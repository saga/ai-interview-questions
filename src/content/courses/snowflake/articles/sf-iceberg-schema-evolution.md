# Iceberg Schema Evolution 与字段标识

Lakehouse 表通常由多个引擎消费。数据团队新增字段或重命名列后，Snowflake 查询正常，Spark 作业却读错字段，问题往往不是“文件里没有列”，而是不同组件对 Iceberg Schema、字段 ID 和 Catalog 元数据的理解不一致。Schema Evolution 必须作为数据契约变更管理。

## Iceberg 为什么使用字段 ID

Iceberg Schema 为字段分配稳定的 ID。读取旧数据文件时，读引擎可以依据字段 ID 将文件中的字段映射到当前 Schema，而不是仅依赖列的位置或名称。这使得新增列、删除列和重命名列等演进更容易保持历史数据语义。

字段 ID 不是允许任意修改 Schema 的许可证。不同类型转换有兼容性规则，某些变更可能被特定引擎或 Catalog 限制。生产变更应通过受支持的 Iceberg 写入工具和 Catalog API 执行，不应直接手工修改元数据文件。

## 常见变更及风险

- **新增列**：旧文件没有该字段，读取时通常按 Schema 规则处理缺失值；需要确认 Nullable 和默认值语义。
- **删除列**：当前 Schema 不再暴露字段，但旧 Snapshot 仍可能引用旧元数据；消费者可能仍依赖旧字段。
- **重命名列**：字段 ID 保持关联时，Iceberg 可以保留字段身份；但下游 SQL、BI、代码和外部映射仍可能按旧名称引用。
- **类型调整**：部分类型提升有明确支持规则，缩窄精度、改变语义或跨引擎映射可能造成数据丢失或读取失败。
- **嵌套字段变更**：Struct、List 和 Map 内部字段也有标识和兼容性要求，不能只测试顶层列。

## 发布 Schema 变更的流程

1. 找到数据产品 Owner 和所有消费者，确认字段用途和兼容要求；
2. 在开发或候选表执行变更，保留变更前后的 Snapshot；
3. 用 Snowflake、Spark 及实际下游引擎读取新旧数据；
4. 检查 Decimal 精度、Timestamp 时区、Nullable 和嵌套结构映射；
5. 更新 SQL、BI 模型、数据契约和数据字典；
6. 安排兼容窗口，监控旧字段使用情况，再决定何时移除旧接口。

## 案例：列重命名后历史数据读取异常

数据团队将 CUSTOMER_NO 改名为 CUSTOMER_ID。Iceberg 元数据更新后，Snowflake 当前查询可以读取新名称，但一个旧 Spark 作业仍使用 CUSTOMER_NO，导致作业失败。此时要确认字段 ID 是否按预期保留、作业所用 Iceberg 客户端版本是否兼容、Catalog 是否提供一致的 Schema，以及旧消费者是否需要兼容视图或迁移窗口。

不能仅凭 Snowflake 查询通过就宣布变更完成。多引擎平台必须对每个消费者做契约验收。

## 验收矩阵

| 验证对象 | 检查内容 |
| --- | --- |
| 新 Snapshot | 新 Schema、字段 ID 和样本数据正确 |
| 旧 Snapshot | 历史版本仍可按预期读取 |
| Snowflake | 列名、类型、NULL 和查询结果 |
| 外部引擎 | Catalog 元数据和文件读取兼容 |
| 下游消费者 | SQL、BI、模型和应用契约更新 |
| 回退方案 | 保留旧接口或恢复到可用 Snapshot 的条件 |

## 场景分析

Spark 为交易表新增了 SETTLEMENT_STATUS，Snowflake 查询仍可运行，但下游报表把新状态映射成 NULL。结构演进成功不代表业务语义兼容。先检查 Schema 和字段 ID，再更新状态映射、质量规则和 Semantic View；同时用旧 Snapshot 与新 Snapshot 的样本验证历史查询，确认未知枚举值不会静默丢失。

## 自测

1. 变更是否通过受支持的 Catalog/写入路径执行？
2. 是否保留并测试旧 Snapshot？
3. 是否通知并验证所有下游消费者？
4. 是否把字段名兼容误认为字段语义兼容？

## 参考资料

- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Apache Iceberg Schema Evolution](https://iceberg.apache.org/docs/latest/evolution/)
