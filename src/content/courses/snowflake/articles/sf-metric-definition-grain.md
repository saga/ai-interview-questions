# Metric 定义、粒度与非可加指标

## “客户数”为什么在不同报表中出现不同结果

营销报表按客户 ID 去重，风险报表按账户去重，财务报表按月末活跃客户统计。三张报表都叫“客户数”，实际定义不同。Semantic View 的 Metric 必须说明计算口径和粒度，不能只保存一个表达式。

## Metric 应包含的定义

至少明确分子、分母、过滤条件、聚合方式、时间窗口、去重键、币种和空值处理。平均余额、收益率、活跃客户数等指标通常不是简单可加指标，跨时间或维度汇总需要重新计算。

## 示例

若每日活跃客户数为 COUNT(DISTINCT CUSTOMER_ID)，月度活跃客户数应对整个月的客户集合去重，不能把每天人数相加。平均余额也应按业务要求计算时间加权平均或月末快照，而不是将日余额相加。

## 验证与治理

为每个关键 Metric 维护 Owner、业务定义、Golden Query 和适用维度。修改定义时运行受影响问题集，并由业务 Owner 批准。自然语言别名可以帮助检索，但不能替代计算定义。

## 自测

1. 为什么月度活跃客户数不能直接累加每日活跃客户数？
2. 一个 Metric 的业务定义至少应明确哪些条件？
3. Semantic View 别名能否替代财务对指标口径的审批？

## 参考资料

- [Semantic Views Overview](https://docs.snowflake.com/en/user-guide/views-semantic/overview)
- [Cortex Analyst](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst)

## 指标版本与历史可比性

指标口径变化后，应决定历史数据是否重算、是否保留旧版本以及报表如何标记口径切换日期。比如客户活跃定义从“发生交易”变为“登录或交易”，历史趋势会发生结构性变化。不能把新旧口径拼在同一条时间序列里而不做说明。每个重要指标应有业务 Owner、版本、生效日期和 Golden Query。
