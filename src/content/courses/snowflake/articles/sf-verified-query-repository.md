# Verified Query Repository 与黄金问题集

## 模型回答正确一次，为什么不代表可以投入生产

业务用户问“本季度日本地区净销售额”，Cortex Analyst 生成 SQL 并返回正确结果。团队因此认为语义模型已经完成。实际上，这只验证了一条问题路径。Verified Query Repository（VQR）用于保存经业务确认的问题与 SQL，形成可复用的可信查询样例。

## VQR 的作用

Verified Query 可以指导 Analyst 理解特定问法、语义映射和 SQL 模式，也可用于评测。它不是任意 SQL 片段库；每条查询应有明确业务问题、语义对象、结果口径和责任人。

## 维护原则

问题应覆盖真实用户表达、同义词、时间范围、过滤和 Join；Ground Truth SQL 应直接引用 Semantic View 定义的逻辑实体和指标。每条记录需要说明适用范围和最后验证时间。业务口径变化时，由 Owner 决定是否更新。

## 避免评测泄漏

若某条 VQ 被选为评测 Ground Truth，应按当前评测机制避免它同时作为运行时提示而抬高成绩。评测集、指导样例和生产查询应分开管理，并固定版本。

## 自测

1. VQR 为什么不是简单的 SQL 收藏夹？
2. Ground Truth SQL 为什么应使用 Semantic View 的逻辑实体？
3. 评测问题同时作为运行时提示会造成什么风险？

## 参考资料

- [Verified Query Repository](https://docs.snowflake.com/en/user-guide/views-semantic/verified-query-repository)
- [Cortex Analyst Evaluations](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst-evaluations)

## 黄金问题集的维护节奏

VQR 不应只在首次上线时建立。每次业务术语变化、Semantic View 修改或用户反馈都可以转化为新的问题样例。对每条样例记录验证人、数据截止时间和 SQL 版本；若业务口径改变，旧样例应标记过期而不是悄悄覆盖。还应保留无法回答和需要澄清的问题，评估系统是否能正确识别语义缺口。
