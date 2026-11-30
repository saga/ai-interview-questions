# 存储成本、Time Travel 与数据保留优化

## 数据量没增长很多，存储费用为什么持续上升

平台团队发现表的当前数据量稳定，但存储费用增加。原因可能包括 Time Travel 历史版本、克隆、Transient/Permanent 表选择、未清理 Stage 文件和长期保留的数据产品。

## 当前数据与历史数据分开看

Snowflake 存储计量可能涉及当前数据、Time Travel 历史数据和 Fail-safe 等不同部分。Time Travel 保留期越长，更新/删除频繁的表可能保留更多历史数据。克隆初始共享底层存储，但后续变化会产生额外存储。不能把克隆理解为永久零成本副本。

## 表类型与保留策略

Permanent 表适合需要标准持久性和恢复能力的数据；Transient/Temporary 表适用于有明确较短生命周期或不需要 Fail-safe 的场景，但应确认恢复需求。表类型不能只按成本选，还要考虑业务恢复目标和 Edition 支持的保留期。

## 建立存储治理

按数据域、表类型、保留天数、更新时间和访问频率分析；识别过期 Stage 文件和未使用克隆；评估历史保留是否与法规、恢复和业务要求一致。不要为了降成本随意缩短关键交易表的保留期。

## 场景推演：生产数据中的边界与验证

假设交易明细表设置较长 Time Travel 保留期，同时保留大量历史分区，存储费用在数据删除后仍未下降。应区分活动数据、Time Travel 历史数据和 Fail-safe 相关存储，检查表级保留设置、数据变更频率和历史版本体量，再评估是否能缩短非关键数据保留窗口。变更前需确认监管留存和恢复目标，不能为了节省存储而破坏审计或恢复要求；变更后比较 Storage Usage 趋势而非只看 DELETE 行数。

## 自测

1. 克隆创建时存储成本低，为什么之后仍可能增加？
2. Time Travel 保留期与数据变更频率有什么关系？
3. 选择 Transient 表之前，必须确认哪些恢复和合规要求？

## 参考资料

- [Storage Cost](https://docs.snowflake.com/en/user-guide/cost-understanding-storage)
- [Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel)
- [Table Types](https://docs.snowflake.com/en/user-guide/tables-temp-transient)