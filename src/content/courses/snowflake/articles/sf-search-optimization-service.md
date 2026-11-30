# Search Optimization Service 的适用场景

## 点查很慢，增加 Warehouse 为什么帮助有限

客服应用经常按账户号查询一两行数据。表非常大，查询过滤条件选择性很高，但微分区仍可能需要检查较多数据。Search Optimization Service 可以为特定查询模式建立辅助搜索结构，帮助减少某些查找的扫描。

## 它不是通用索引

Snowflake 标准表通常不使用传统数据库那种由用户管理的 B-tree 索引。Search Optimization 是服务级优化能力，适用于文档支持的谓词和数据类型场景，启用后会有维护成本和存储成本。它不保证所有查询都会变快。

## 如何评估

先从 Query Profile 找到高扫描、低返回行数的点查；确认谓词是否属于支持范围；估算查询频率和数据变化；再在代表性对象上启用并测量。对大量范围扫描或复杂聚合，可能不是最佳方案。

## 成本与治理

把服务启用范围限制在明确对象和列，观察维护费用与查询收益。不要把 Search Optimization 当作“给整库加索引”的开关。变更前后使用相同参数和数据快照对比扫描与延迟。

## 自测

1. Search Optimization 与传统 B-tree 索引有什么不同？
2. 哪类查询模式更值得评估 Search Optimization？
3. 为什么必须把维护成本纳入收益计算？

## 参考资料

- [Search Optimization Service](https://docs.snowflake.com/en/user-guide/search-optimization-service)

## 与其他优化方式比较

若查询主要按日期范围扫描大量记录，优先检查微分区裁剪和数据布局；若查询按账户号等高选择性条件点查，才进一步评估 Search Optimization。若瓶颈是并发排队或 Join 输出放大，搜索辅助结构不会解决根因。启用前要在代表性查询上记录扫描量、响应时间和维护 Credits，启用后持续观察查询模式是否变化。业务查询不再使用相关谓词时，应重新评估该服务是否仍有价值。
