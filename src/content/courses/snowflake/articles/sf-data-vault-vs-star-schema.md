# Data Vault 与星型模型的职责边界

## 为什么审计层和分析层不一定使用同一种模型

金融机构需要保存多个源系统的原始业务关系，便于追踪来源和历史变化；分析团队又希望快速构建简单、稳定的指标模型。若只用星型模型，源系统变化和历史追溯可能变得复杂；若只用 Data Vault，分析查询会包含大量 Hub、Link 和 Satellite Join，业务用户难以直接使用。

两种模型服务不同目的，不是简单的优劣关系。

## Data Vault 关注可追溯整合

Hub 保存业务键，Link 表示实体关系，Satellite 保存描述属性和历史变化。它适合多源系统整合、来源追踪和历史保留，但需要严格的业务键标准、加载时间和来源标识。它并不会自动保证数据正确，也不能替代数据契约和质量检查。

## 星型模型关注分析可用性

事实表明确业务粒度，维度表提供客户、产品、日期和地区等描述。指标定义更直接，BI 和 Semantic View 更容易消费。维度历史可使用 SCD Type 2，但要确保时间 Join 不重复。

## 分层组合

可以把 Raw 保存源数据，整合层用 Data Vault 或其他可追溯模型维护历史，再通过 Mart 层发布星型模型和数据产品。不是每个企业都需要完整 Data Vault；若源系统少、变化有限，直接建设清晰的规范化模型和分析 Mart 可能更简单。

## 决策依据

评估源系统数量、变更频率、审计追溯要求、历史回放、消费者复杂度、团队建模能力和查询成本。不要因为某种方法流行就强行采用。

## 自测

1. 为什么 Data Vault 适合多源历史整合，却不一定适合作为 BI 直接查询模型？
2. 何时可以跳过 Data Vault，直接建设分析 Mart？
3. 无论选择哪种模型，业务粒度和来源追踪为什么仍然重要？

## 参考资料

- [Snowflake Data Modeling](https://docs.snowflake.com/en/user-guide/data-modeling)
- [Micro-partitions and Data Clustering](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)