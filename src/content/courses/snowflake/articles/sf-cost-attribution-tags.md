# Snowflake 成本归属与标签治理

## 账单知道用了多少 Credits，却不知道哪个业务产品负责

平台团队看到账户每月消耗增加 18%，但无法说明是风险批处理、财富管理报表还是 Cortex Search 导致。没有成本归属，FinOps 只能建议“少跑一点”，无法形成可执行的工程改进。

## 建立成本归属维度

至少要区分 Warehouse Compute、Serverless Features、Storage、Cloud Services 和 Data Transfer 等费用类别。Warehouse 使用可以结合 Warehouse 名称、Resource Monitor、Query History 和标签归属；Serverless 功能和存储则需要各自的使用视图，不能假设一个 Warehouse 标签覆盖所有费用。

建议把成本归属映射到业务域、数据产品、环境和 Owner。对象 Tag 可记录责任属性，但实际账单归属仍要结合计量视图和查询历史。

## 建立成本数据集

使用适当的 Account Usage 计量视图汇总 credits，再关联 Warehouse、Query、业务域和时间窗口。Account Usage 数据可能延迟，短期实时告警与月度结算应采用不同数据源和时效说明。

## 从总额转向单位经济性

总成本上涨可能因为业务量增长。应同时计算每百万行处理成本、每次报表请求成本、每个活跃用户成本或每个数据产品刷新成本。单位成本上升时，再拆解查询扫描、仓库空闲、重试、Serverless 维护和存储增长。

## 自测

1. 为什么 Warehouse 标签不能自动归属所有 Serverless 费用？
2. 业务量增长时，如何区分合理成本增长和效率退化？
3. 成本归属模型需要哪些维度和数据源？

## 参考资料

- [Cost Management](https://docs.snowflake.com/en/user-guide/cost-management)
- [Understanding Compute Cost](https://docs.snowflake.com/en/user-guide/cost-understanding-compute)
- [Account Usage](https://docs.snowflake.com/en/sql-reference/account-usage)