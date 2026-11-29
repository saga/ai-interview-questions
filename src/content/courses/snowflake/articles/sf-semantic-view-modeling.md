# Semantic View 建模：从业务指标到可查询语义

## 为什么 Text-to-SQL 会把收入算错

财务团队问“上季度净收入”，模型生成 SQL 后结果比财务报表高 12%。原因可能不是模型能力，而是“净收入”没有统一定义：退款是否扣减、税费是否包含、订单日期还是入账日期、跨币种如何换算。

Semantic View 把业务实体、维度、指标和关系显式描述给 Cortex Analyst 等消费者。它不是普通 View 的另一种写法，而是面向自然语言分析的语义层。

## 先建模业务而不是列名

每个 Logical Table 要明确业务粒度和主键；Dimension 描述可分组和过滤的属性；Metric 描述聚合口径；Relationship 表达表之间的连接。若订单与订单明细是一对多，Relationship 必须反映真实基数，避免指标被 Join 放大。

## 设计示例

订单事实表粒度为订单明细，包含 LINE_AMOUNT、DISCOUNT_AMOUNT、TAX_AMOUNT 和 REFUND_AMOUNT。净销售额可以定义为明细金额减折扣和退款，但是否包含税要由财务批准。不能让 LLM 在每次提问时自行猜测。

## 验证

使用 DESCRIBE SEMANTIC VIEW、SHOW SEMANTIC METRICS 等检查对象定义；再用 Golden Query 验证结果粒度、Join、日期和指标。对象创建成功只证明语法和元数据可用，不证明业务定义正确。

## 自测

1. Semantic View 中为什么要先明确 Logical Table 粒度？
2. 一对多 Relationship 可能如何放大订单金额？
3. 如何验证“净收入”不是模型临时猜出来的口径？

## 参考资料

- [Semantic Views Overview](https://docs.snowflake.com/en/user-guide/views-semantic/overview)
- [Cortex Analyst](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst)