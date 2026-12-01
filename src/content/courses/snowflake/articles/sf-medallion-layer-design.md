# Raw、Curated、Product 分层与数据质量边界

一个项目把数据分成 RAW、CLEAN 和 FINAL 三层，但三层都只是复制表。Raw 已经覆盖源值，Clean 没有质量规则，Final 又把业务逻辑写进 BI SQL。层次存在，却没有明确责任。分层的价值在于区分原始证据、可复用整合和业务消费接口。

## Raw 层保留来源证据

Raw 层尽量保留原始字段、源系统标识、批次、到达时间和文件元数据。它不意味着完全不做安全控制：敏感字段仍应分类和限制访问。Raw 的目标是可追溯和可重放，而不是把所有脏数据无限制公开。

对于文件摄取，应保留文件路径、校验和、批次 ID 和加载时间；对于 CDC，应保留源事件 ID、操作类型和源端顺序。

## Curated 层处理结构与业务一致性

Curated 层负责类型标准化、去重、主数据映射、事件时间处理和可复用实体关系。转换逻辑应版本化，质量失败应隔离并保留原始批次，不能静默丢弃。

Curated 也应明确数据粒度。例如交易明细、账户日余额和客户月度快照不能因为都属于“交易域”就混在同一张表中。

## Product 层承载稳定业务契约

Product 层提供明确粒度、指标口径、SLO、访问策略和消费者接口。它可以是表、视图、Semantic View 或受控数据共享对象。业务用户不应依赖 Raw 的内部列名和临时清洗逻辑。

产品 Owner 应负责字段定义、刷新频率、质量门槛、权限和弃用通知。Product 不只是 Gold Schema，而是有消费者承诺的数据服务。

## Snowflake 的实现选择

可用 Schema 表达不同层，也可以按数据域和环境划分 Database。COPY INTO/Snowpipe 负责摄取，Streams/Tasks 或 Dynamic Tables 负责转换编排。选型应根据延迟、增量能力、依赖复杂度和运维责任，而不是把所有任务都塞进一种机制。

## 案例：迟到且重复的交易文件

每日交易源文件会迟到、重复投递且偶尔修订。Raw 层应保留原始文件标识、到达时间和批次；Curated 层按业务键与事件版本完成去重和标准化；Product 层再形成账户日汇总。

若把去重逻辑放在 Raw，原始证据会丢失；若把业务规则全部推迟到 Product，多个消费团队会各自重复实现。验收时抽取一笔重复交易，追踪其从原始文件到汇总指标的变化并核对行数和金额。

## 自测

1. 同一交易文件重复投递时，应该在哪一层保留重复证据、在哪一层完成幂等去重？说明原因。
2. 如果账户日汇总被多个 BI 团队采用，Product 层至少需要明确哪些粒度、刷新、质量和访问契约？
3. 迟到文件修订了历史交易后，如何验证 Curated 重算没有造成 Product 汇总重复累计？

## 参考资料

- [Data Loading Overview](https://docs.snowflake.com/en/user-guide/data-load-overview)
- [Dynamic Tables](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview)
