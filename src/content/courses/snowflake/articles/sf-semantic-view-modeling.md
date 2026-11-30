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
## 用基金净值和收益率说明指标口径

投资组合分析中，“期末资产规模”“区间收益”和“净流入”都是常见指标，但它们不能用同一种聚合方式处理。期末资产规模是某个估值时点的快照，跨日期相加没有业务意义；区间收益需要明确收益率算法、现金流处理和时间窗口；净流入通常是期间内流入减流出，可以按时间和产品汇总，但仍需定义币种换算口径。

因此，Semantic View 的建模起点不是列名，而是业务指标字典。每个指标都应有业务定义、计算公式、粒度、时间口径、币种口径、过滤条件、可加性、Owner 和批准状态。若财务、风险和投资团队对同一个名称有不同定义，应先处理口径冲突，不要把它们塞进一个含糊的 Metric。

## 建模前先画出粒度和关系

假设数据模型包含 Portfolio、Position、Security、Price 和 Cash Flow。Position 可能是一只组合在某个估值日期持有某证券的一条记录；Price 可能是一只证券在某个市场日期的一条记录；Cash Flow 则是一笔现金流事件。它们的主键和粒度不同。若 Position 直接 Join 到多条 Price 历史记录，持仓市值可能被重复累计。

建模时先写出每张表“一行代表什么”，再验证主键唯一性、外键覆盖率、有效日期区间和 Join 基数。对于价格或评级等带有效期的数据，还要明确使用交易日期、估值日期还是当前有效记录。Semantic View 的 Relationship 是对业务关系的声明，不会替代数据质量检查，也不会自动推断正确的时间有效性。

## 把指标契约变成可验证查询

对每个核心 Metric 准备一组 Golden Queries，至少覆盖正常月份、空结果、重复键、退款或冲正、跨币种、日期边界和多维度组合。查询结果应与经业务确认的基准报表对账，并保留基准数据日期和差异解释。语义模型变更后重跑同一组查询，才能知道指标是否发生了非预期漂移。

Verified Query 或同类验证样例可帮助消费者复用已验证的问题表达，但它不是对任意自然语言问题的正确性保证。模型仍可能选择错误维度或理解错时间范围，所以高风险报表应保留结果校验和人工复核。

## 语义层需要像接口一样版本化

Semantic View 是下游 BI、分析应用和 Cortex Analyst 的契约。新增字段通常比改变既有指标定义风险低；修改指标公式、关系路径或默认过滤条件，可能让已有报表在没有 SQL 变更的情况下改变结果。发布前应列出受影响消费者、兼容策略和回滚方式。指标 Owner 批准业务定义，数据建模团队负责实现，平台团队负责权限和发布，三者不能由一个“模型创建成功”状态代替。
