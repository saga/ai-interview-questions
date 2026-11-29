# 构建 CDC 实时数据链路：PostgreSQL 到 Snowflake

## 场景与目标

订单系统运行在 PostgreSQL。运营看板希望在几分钟内看到订单状态和支付变化，全量抽取既浪费资源，也容易让数据晚到。团队决定通过 CDC（Change Data Capture，变更数据捕获）把 PostgreSQL 中新增、修改和删除的记录持续送到 Snowflake。

CDC 不是简单地“把变化发过去”。系统必须知道自己已经读到源数据库的哪里，断线后才能继续；也要处理重复消息、迟到事件、字段变化和目标端短暂不可用。设计时要区分三个不同位置：PostgreSQL WAL 中的 LSN、CDC Connector 自己保存的读取进度，以及 Snowflake Named Channel 使用的 offset token。它们分别属于源数据库、连接器和目标摄取通道，不是同一个值。

## 先理解 PostgreSQL 如何提供行变化

PostgreSQL 使用 WAL（Write-Ahead Log，预写日志）记录数据库变化。事务修改数据时，相关日志记录会先写入 WAL，再按数据库的持久化规则写入数据文件。逻辑解码（Logical Decoding）能够把 WAL 中的底层记录转换成 INSERT、UPDATE、DELETE 等可以交给外部程序处理的变化。

CDC 通常通过 Logical Replication Slot（逻辑复制槽）读取这些变化。复制槽会记住消费者处理到哪里，并让 PostgreSQL 保留仍可能需要发送的 WAL。若连接器停了很久，复制槽会阻止 PostgreSQL 清理一部分旧 WAL；磁盘空间可能因此持续增长，所以必须监控复制槽积压，而不是只看连接器进程是否存活。

PostgreSQL 用 LSN（Log Sequence Number，日志序列号）标记 WAL 中的位置。它本质上是 WAL 日志中的一个递增位置，可用于判断读取进度和积压量。CDC Connector 可能直接保存 LSN，也可能把它包装成自己的 offset（读取位置标记），具体取决于连接器实现。排查时应看连接器文档，不能假设每个产品的 offset 都等于 PostgreSQL 的 LSN。

## PostgreSQL 到 Snowflake 的变化传输链路

~~~mermaid
flowchart LR
  PG[(PostgreSQL)] --> WAL[WAL / Logical Decoding]
  WAL --> Slot[Logical Replication Slot]
  Slot --> Connector[CDC Connector]
  Connector --> Buffer[可选 Buffer / Landing]
  Buffer --> Ingest[流式或微批摄取]
  Ingest --> Raw[(Raw Events)]
  Raw --> Apply[去重、排序、状态合并]
  Apply --> Target[(Current / History)]
  Monitor[源端 LSN、连接器读取位置、目标通道进度、lag、错误率和对账]
  Monitor -.-> Slot
  Monitor -.-> Connector
  Monitor -.-> Target
~~~

从源端到目标端，至少会有三份不同的状态：

| 位置标记 | 由谁维护 | 它回答的问题 |
| --- | --- | --- |
| PostgreSQL LSN | PostgreSQL WAL / 复制槽 | 源数据库的变化日志已经读到哪个位置？ |
| Connector offset | CDC Connector | 连接器已经处理并持久记录到哪里？重启后应从哪里继续？ |
| Snowflake Named Channel offset token | Snowpipe Streaming 客户端与 Snowflake 通道 | 这个写入通道已确认提交到哪条源记录？ |

如果目标端使用普通批量 COPY 或其他摄取方式，可能没有 Snowpipe Streaming 的 Named Channel token；如果使用 Snowpipe Streaming，也不能把目标通道的 token 当成 PostgreSQL 复制槽的 LSN。跨系统恢复时，必须明确每一段的提交确认和重放规则。

## 配置源数据库、CDC Connector 和目标摄取

1. **限定同步范围。** 只同步有明确消费需求的表，检查主键、更新频率、事务大小、DDL 变化和删除语义。没有稳定键的表要先设计事件标识。
2. **配置 PostgreSQL 源端。** 启用逻辑解码所需的 WAL 配置，创建最小范围的 publication 和逻辑复制槽；评估 WAL 产生速度、slot 保留、磁盘告警、长事务和副本延迟。
3. **配置 CDC Connector。** 明确全量快照与增量读取如何切换、LSN 或 Connector offset 如何保存、失败后如何恢复、Schema 变化如何处理，以及凭证和网络边界。
4. **选择目标端摄取方式。** 根据事件速率、延迟、连接器支持和运维能力选择流式或微批处理。Snowpipe Streaming 负责把行数据写入 Snowflake，不负责替代 PostgreSQL 的 WAL 读取和复制槽管理。
5. **保留源端证据。** Raw 事件尽可能保留源表、主键、操作类型、源事务标识、源 LSN、业务时间、摄取时间和 Schema 版本，不要只保存合并后的最终行。
6. **设计重放和去重。** 使用稳定事件键或源端位置去重；同一主键按源端顺序处理。迟到、重复和乱序事件要有显式策略。
7. **处理删除和结构变化。** 确保 DELETE 能影响目标状态；新增列、类型变化和表重命名要有兼容策略。无法安全自动应用的变更应隔离并告警。
8. **演练故障恢复。** 模拟连接器停止、目标不可用、网络中断和复制槽积压，分别验证源端 LSN、连接器读取位置和目标摄取进度如何恢复；同时检查 WAL 保留量、回补窗口和最终对账。

## 实时延迟、WAL 保留和故障恢复成本

- 消费者长期停滞会导致 PostgreSQL 保留更多 WAL，磁盘用量可能持续增长。需要复制槽积压监控、告警和有界恢复计划。
- 秒级链路需要持续运行的组件、告警、容量规划和故障演练；业务只要求小时级或日级时，微批处理往往更简单、更便宜。
- Raw 事件适合审计和重放，Current 表服务查询。两者应明确保留期限、修正规则和业务主键。
- 每个组件都保存自己的处理进度，并有自己的提交边界。源端确认读取、连接器保存进度、目标表成功写入不一定同时发生。
- 目标写入和下游业务操作也不是同一件事。即使数据已经进入 Snowflake，通知、账单或外部工单仍需要独立的幂等和重试机制。

## 故障演练必须证明的恢复能力

- PostgreSQL 复制槽的积压量、WAL 保留量和磁盘使用有监控与告警。
- Connector 的读取进度已持久化，故障恢复知道从哪里继续。
- 目标写入超时后能判断批次是否提交；重放同一事件不会造成重复业务结果。
- 同一事件重复交付后目标状态不变，UPDATE、DELETE 和 Schema 变化都有测试。
- 能比较源端与目标端相同边界上的行数、主键集合或业务汇总。
- 目标端中断后能恢复，并能证明积压已消化、拒绝记录已处理。

## 关联知识点

以下节点教程保持各自独立；本教程只提供工程流程上的关联入口。

- [PostgreSQL WAL 与高可用](../articles/postgresql-wal-replication-ha.md)
- [PostgreSQL 事务与 MVCC](../articles/postgresql-transactions-mvcc.md)
- [PostgreSQL 锁与并发](../articles/postgresql-locks-concurrency.md)
- [Streams 与 CDC 事务语义](../articles/change-capture-processing.md)
- [Snowpipe Streaming](../articles/snowpipe-streaming.md)
- [Snowflake Connectors 与集成](../articles/snowflake-connectors-integrations.md)
- [增量管道幂等、去重与迟到数据](../articles/incremental-pipeline-reliability.md)
- [Snowflake 管道可靠性](../articles/snowflake-guide-reliability.md)
- [资源监控与账户用量](../articles/snowflake-resource-monitoring-account-usage.md)

## 参考资料

- [PostgreSQL Logical Replication](https://www.postgresql.org/docs/current/logical-replication.html)
- [PostgreSQL Logical Decoding Concepts](https://www.postgresql.org/docs/current/logicaldecoding-explanation.html)
- [PostgreSQL WAL Internals and LSN](https://www.postgresql.org/docs/current/wal-internals.html)
- [Snowpipe Streaming Overview](https://docs.snowflake.com/en/user-guide/snowpipe-streaming/data-load-snowpipe-streaming-overview)
- [Dynamic Tables Decision Guide](https://docs.snowflake.com/en/user-guide/dynamic-tables/decision-guide)
