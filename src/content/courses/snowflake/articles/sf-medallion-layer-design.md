# Raw、Curated、Product 分层与数据质量边界


![Raw、Curated 与 Product 分层](/diagrams/snowflake-medallion-pipeline.svg)


## 为什么所有表都叫 CLEAN 不代表数据真的干净

一个项目把数据分成 RAW、CLEAN 和 FINAL 三层，但三层都只是复制表。Raw 已经覆盖源值，Clean 没有质量规则，Final 又把业务逻辑写进 BI SQL。层次存在，却没有明确责任。

分层的价值在于区分原始证据、可复用整合和业务消费接口。名称可以不同，但每层必须有清楚的输入、输出、质量和重跑责任。

## Raw 层保留来源证据

Raw 层尽量保留原始字段、源系统标识、批次、到达时间和文件元数据。它不意味着完全不做安全控制：敏感字段仍应分类和限制访问。Raw 的目标是可追溯和可重放，而不是把所有脏数据无限制公开。

## Curated 层处理结构与业务一致性

Curated 层负责类型标准化、去重、主数据映射、事件时间处理和可复用实体关系。转换逻辑应版本化，质量失败应隔离并保留原始批次，不能静默丢弃。

## Product 层承载稳定业务契约

Product 层提供明确粒度、指标口径、SLO、访问策略和消费者接口。它可以是表、视图、Semantic View 或受控数据共享对象。业务用户不应依赖 Raw 的内部列名和临时清洗逻辑。

## Snowflake 的实现选择

可用 Schema 表达不同层，也可以按数据域和环境划分 Database。COPY INTO/Snowpipe 负责摄取，Streams/Tasks 或 Dynamic Tables 负责转换编排。选型应根据延迟、增量能力、依赖复杂度和运维责任，而不是把所有任务都塞进一种机制。

## 验收与常见误区

每层定义 Owner、质量门槛、保留策略、访问 Role 和重跑方式；检查从源批次到产品指标的血缘；验证同一批次重跑不会重复累计。常见错误是只按命名分层、Raw 无限制开放、业务逻辑散落在报表中、没有数据产品契约。

## 场景推演：生产数据中的边界与验证

假设每日交易源文件会迟到、重复投递且偶尔修订，Bronze 层应保留原始文件标识、到达时间和批次，Silver 层按业务键与事件版本完成去重和标准化，Gold 层再形成账户日汇总。若把去重逻辑放在 Bronze，原始证据会丢失；若把业务规则全部推迟到 Gold，多个消费团队会各自重复实现。验收时抽取一笔重复交易，追踪其从原始文件到汇总指标的变化并核对行数和金额。

## 自测

1. Raw 层为什么仍然需要敏感数据访问控制？
2. 哪些逻辑应该放在 Curated，哪些应该由 Product 层对消费者承诺？
3. 同一批次重跑后金额翻倍，说明哪一层的幂等设计存在问题？

## 参考资料

- [Data Loading Overview](https://docs.snowflake.com/en/user-guide/data-load-overview)
- [Dynamic Tables](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview)