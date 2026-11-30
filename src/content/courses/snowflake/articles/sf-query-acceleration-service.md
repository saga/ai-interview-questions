# Query Acceleration Service 的收益边界

## 某些扫描查询很慢，是否都应该开启加速服务

Query Acceleration Service（QAS）可以在符合条件的查询上使用额外计算资源，帮助处理部分扫描和过滤工作负载。它不是对所有 SQL 生效的通用加速器，也不替代查询设计和仓库容量规划。

## 先识别候选查询

从 Query Profile 和 Query History 观察扫描规模、过滤选择性、查询类型和执行阶段。确认当前查询符合 QAS 支持条件，再估算加速服务额外消耗。若瓶颈是排队、Join 基数错误或权限检查，QAS 不会解决根因。

## 以成本与延迟一起评估

选取代表性查询，记录启用前后的响应时间、扫描量、Warehouse credits 和 QAS credits。要用相同数据、参数和缓存条件进行比较。若延迟下降但单位查询成本明显增加，应确认业务是否真正需要该收益。

## 常见误区

把 QAS 当作自动调大 Warehouse；认为启用后所有查询都会受益；只看运行时间不看额外 credits；没有设置适用范围和预算。

## 自测

1. QAS 能否解决查询排队？为什么？
2. Query Profile 显示 Join 行数膨胀，应该先开 QAS 吗？
3. 如何判断加速收益是否值得额外计算成本？

## 参考资料

- [Query Acceleration Service](https://docs.snowflake.com/en/user-guide/query-acceleration-service)
- [Query Profile](https://docs.snowflake.com/en/user-guide/ui-query-profile)

## 试点时如何避免误判

选择一组稳定且具有代表性的扫描查询，在相同数据快照、参数和 Warehouse 规格下做启用前后对比。记录查询延迟、扫描字节、Warehouse Credits 和 QAS 额外 Credits。不要把缓存命中、数据量变化或并发差异算成服务带来的收益。试点结果还应覆盖失败查询和边界 SQL，确认没有因为开启加速而改变结果语义或影响预算。
