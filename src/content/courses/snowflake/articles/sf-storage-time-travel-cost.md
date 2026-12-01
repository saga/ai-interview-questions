# 存储成本、Time Travel 与数据保留优化

平台团队发现表的当前数据量稳定，但存储费用增加。原因可能包括 Time Travel 历史版本、克隆、Transient/Temporary 表选择、未清理 Stage 文件和长期保留的数据产品。存储治理需要区分当前数据、历史版本和业务保留要求，而不是简单删除旧数据。

## 当前数据与历史数据分开看

Snowflake 存储计量可能涉及当前数据、Time Travel 历史数据和 Fail-safe 等不同部分。Time Travel 保留期越长，更新或删除频繁的表可能保留更多历史数据。克隆初始共享底层存储，但后续变化会产生额外存储。不能把克隆理解为永久零成本副本。

## 表类型与保留策略

Permanent 表适合需要标准持久性和恢复能力的数据；Transient 或 Temporary 表适用于有明确较短生命周期或不需要 Fail-safe 的场景，但应确认恢复需求、支持限制和适用 Edition。表类型不能只按成本选，还要考虑业务恢复目标和合规要求。

## 建立存储治理

按数据域、表类型、保留天数、更新时间和访问频率分析；识别过期 Stage 文件和未使用克隆；评估历史保留是否与法规、恢复和业务要求一致。不要为了降成本随意缩短关键交易表的保留期。

对存储量变化，应结合数据变更率和历史版本体量分析。DELETE 行数减少不代表存储立即下降，因为历史版本和文件生命周期仍可能影响计量。

## 案例：删除交易后存储费用没有下降

交易明细表设置较长 Time Travel 保留期，同时保留大量历史数据。数据团队删除旧记录后，存储费用并未立即下降。应区分活动数据、Time Travel 历史数据和 Fail-safe 相关存储，检查表级保留设置、数据变更频率和历史版本体量，再评估是否能缩短非关键数据保留窗口。

变更前需确认监管留存和恢复目标，不能为了节省存储而破坏审计或恢复要求；变更后比较 Storage Usage 趋势，而不是只看 DELETE 行数。

## 场景分析

交易表执行大批量 DELETE 后，当前查询行数下降，存储账单却没有同步减少。先检查 Time Travel 保留期、表类型、历史版本和克隆，再结合 Storage Usage 判断变化。若涉及监管留存，不要为了降成本随意缩短保留窗口；应由数据 Owner、法务和平台团队共同确认恢复与留存要求，再安排后续清理。

## 自测

1. 是否区分当前数据、Time Travel 历史和 Fail-safe？
2. 克隆和 Stage 是否有生命周期与清理 Owner？
3. 表类型是否符合恢复和合规要求？
4. 存储优化是否基于计量趋势而不是一次性删除量？

## 参考资料

- [Storage Cost](https://docs.snowflake.com/en/user-guide/cost-understanding-storage)
- [Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel)
- [Table Types](https://docs.snowflake.com/en/user-guide/tables-temp-transient)
