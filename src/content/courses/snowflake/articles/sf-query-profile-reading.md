# Query Profile 阅读与瓶颈定位

## 查询慢，不等于 Warehouse 太小

一个客户资产查询从 8 秒变成 90 秒。团队直接把 Warehouse 从 Medium 调到 Large，查询仍然慢。Query Profile 显示主要时间花在大表扫描和 Join 后数据放大，而不是计算资源不足。

Query Profile 把 SQL 执行拆成算子与阶段，帮助定位扫描、Join、聚合、排序、网络传输和排队等成本。它是诊断证据，不是自动优化建议。

## 先区分等待和执行

Query History 可以查看总耗时、排队和执行时间；Query Profile 展示执行计划内部算子。若查询主要在排队，应检查并发、Warehouse 负载和多集群策略；若扫描占主导，应检查微分区裁剪和列选择；若 Join 输出行数远大于输入，则检查基数和重复键。

## 阅读顺序

先看整体 DAG 和耗时占比；再定位最大耗时节点；比较输入/输出行数；查看扫描分区、字节数和溢写；最后检查是否有远程数据传输或重复计算。不要只盯着最红的节点，还要理解它在整个计划中的输入规模。

## 形成可复现基线

固定查询文本、参数、数据规模和仓库配置。结果缓存可能使第二次运行极快，因此性能比较要区分缓存命中和真实执行。记录 Query ID、Profile、扫描量、运行时和成本，才能判断优化是否有效。

## 自测

1. Query History 显示排队时间长、执行时间短，应先调整 SQL 还是并发配置？
2. Join 输出行数远大于输入行数，最可能需要检查什么？
3. 为什么比较两次查询耗时时必须区分结果缓存？

## 参考资料

- [Query Profile](https://docs.snowflake.com/en/user-guide/ui-query-profile)
- [Query History](https://docs.snowflake.com/en/user-guide/ui-query-history)

## 优化决策记录

每次优化都应保存查询 ID、SQL 版本、参数、数据规模、Warehouse 规格、缓存状态、扫描分区和运行成本。若扫描量下降但结果集发生变化，应先验证语义是否一致；若延迟下降但 Credits 大幅增加，应比较单位业务成本。只有在结果正确、性能稳定且成本收益可接受时，才将优化固化到生产模型。
