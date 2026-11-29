# Lakehouse 生产实践：围绕 Apache Iceberg 设计开放数据架构

## 多个计算引擎共享同一张表，会遇到什么问题？

平台希望多个计算引擎共享开放表格式，降低被单一引擎锁定的风险，同时继续使用 Snowflake 做分析。Iceberg 是一种开放表格式：它规定数据文件和表元数据如何组织，让不同计算引擎能够理解同一张表的当前状态。它不是计算引擎，也不是对象存储。采用 Iceberg 后，团队仍须决定对象存储、Catalog、写入引擎、快照保留、文件维护和并发冲突由谁负责。

## 对象存储、Catalog 和查询引擎如何协作

~~~mermaid
flowchart TB
  Producers[数据生产者 / ETL] --> Writers[受控写入引擎]
  Writers --> Object[(对象存储 / Parquet)]
  Writers --> Meta[Iceberg Metadata / Snapshots]
  Catalog[Catalog] <--> Meta
  Readers[Snowflake / Spark / 其他引擎] --> Catalog
  Readers --> Object
  Ops[Compaction / Snapshot Expiry / Cleanup] --> Object
  Ops --> Meta
  Governance[权限、审计、质量] -.-> Catalog
~~~

## 建立多引擎读写 Iceberg 表的实施顺序

1. 先明确多引擎读取、数据开放或存储责任等使用动机。若数据只在单一分析平台消费，原生表可能更简单。
2. 定义对象存储桶、加密、网络、生命周期和文件成本责任；区分平台管理表与外部管理表，维护职责不可混用。
3. 确认权威 Catalog、认证方式、命名空间、表注册和元数据刷新行为。Catalog 可以理解为表的目录服务：引擎先通过它找到表当前使用的元数据位置，再读取元数据引用的数据文件。多引擎写入前确认 Catalog 与提交协议支持目标并发模型。
4. 根据过滤条件、文件大小、写入频率和扫描模式设计分区。过细产生小文件和元数据开销，过粗增加无关扫描。
5. 制定 Schema/Partition Evolution、快照保留、过期清理和孤儿文件处理策略，先验证恢复窗口和审计需求。Snapshot 是表在某个时点的数据版本；过期清理会删除不再保留的旧版本元数据。孤儿文件是已经不被当前或保留快照引用、但仍留在对象存储中的文件，清理前要确认没有写入任务仍会使用它们。
6. 确定单写者、分区隔离或经过验证的并发提交模式；冲突后按业务语义重试，不能直接覆盖元数据文件。
7. 迁移时比较行数、主键集合、金额汇总、时间范围、空值分布和抽样结果；先影子读取，再切换消费者。
8. 监控快照数量、metadata 文件增长、小文件比例、孤儿文件、Catalog 失败、写入冲突和查询性能。



## Snowflake 管理和外部管理分别承担哪些责任

- Iceberg 让表格式和元数据规范更开放，但 Catalog、身份、网络和文件维护仍需明确责任。
- Snowflake 管理的 Iceberg 表由 Snowflake 负责更多表生命周期工作；外部管理的表通常由外部 Catalog 或写入引擎维护元数据，团队需要自行负责更多权限、提交和文件维护。具体边界以目标平台当前支持能力为准。
- Schema/Partition Evolution 不代表所有引擎和版本都能无缝读写，上线前应验证兼容矩阵。
- 快照长保留有利于回滚和审计，但保留旧文件会增加成本；多引擎并发写入通常比开放读取更难。

## 多引擎并发写入和恢复测试

- 每张 Iceberg 表有明确 Catalog、存储和写入责任人。
- 目标引擎的读写兼容性经过版本化测试。
- Schema 与分区演进有变更计划和回滚方式。
- 并发冲突、快照过期、小文件和孤儿文件有演练。
- 迁移结果经过数据对账，对象存储和 Catalog 权限可审计。

## 关联知识点

以下节点教程保持各自独立；本教程只提供工程流程上的关联入口。

- [iceberg-open-table-format](../articles/iceberg-open-table-format.md)
- [iceberg-schema-partition-evolution](../articles/iceberg-schema-partition-evolution.md)
- [iceberg-maintenance-concurrency](../articles/iceberg-maintenance-concurrency.md)
- [iceberg-managed-external-basics](../articles/iceberg-managed-external-basics.md)
- [iceberg-metadata-refresh-basics](../articles/iceberg-metadata-refresh-basics.md)
- [iceberg-external-catalog-integration](../articles/iceberg-external-catalog-integration.md)
- [iceberg-metadata-files-manifests](../articles/iceberg-metadata-files-manifests.md)
- [iceberg-write-mode-conflict](../articles/iceberg-write-mode-conflict.md)
- [iceberg-migration-validation](../articles/iceberg-migration-validation.md)
- [snowflake-table-types](../articles/snowflake-table-types.md)

## 参考资料

- [Snowflake Apache Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Manage Apache Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg-manage)
- [Apache Iceberg Documentation](https://iceberg.apache.org/docs/latest/)

