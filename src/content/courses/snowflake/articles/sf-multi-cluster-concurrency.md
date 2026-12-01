# Multi-cluster Warehouse 与并发隔离

早上 9 点大量分析师同时打开仪表盘，查询开始排队。单个查询本身并不慢，问题是并发请求超过当前集群处理能力。此时要区分“单条查询需要更多资源”和“同时有太多查询竞争资源”。

Multi-cluster Warehouse 可以在适用配置下增加集群数量，以处理并发负载；它不是让单条查询自动获得多个集群的资源。单集群扩容和多集群扩展解决不同问题。

## 先识别瓶颈

从 Query History 和 Warehouse Load 观察排队时间、并发数、执行时间和资源利用率。若单条查询运行慢，先优化 SQL 或规格；若大量查询因并发等待，评估 Multi-cluster 和 Scaling Policy。

若查询主要消耗在扫描、Join 或 Spill，多集群不会修复 SQL 的数据处理逻辑。它主要增加并发承载能力。

## 配置取舍

最小/最大集群数、启动扩展时间、Scaling Policy、自动暂停和成本预算都要纳入。最大集群数过低可能无法应对高峰；过高则可能在突发流量中迅速增加 Credits。扩展策略还要结合查询到达模式和业务高峰持续时间。

## 与工作负载隔离配合

ETL、BI、数据科学和 Ad-hoc 查询可使用独立 Warehouse，减少互相争抢。隔离并不意味着数据复制；多个 Warehouse 仍可访问相同持久化数据。资源隔离要配合 Role、Resource Monitor 和成本归属。

## 案例：月末风险查询与数据科学回填同时运行

月末有交互式风险查询、批量估值和数据科学回填同时运行，单集群 Warehouse 的队列时间明显上升。Multi-cluster 可以增加并发服务能力，但不会自动缩短单条低效 SQL，也会增加计算消耗。

先从 Query History 区分执行时间与排队时间，再按工作负载分组观察峰值并发和自动扩缩容行为；如果主要瓶颈是 Join 扫描或 Spill，应先优化查询，只有排队证据充分时才调整集群数。

## 验收方法

模拟高峰并发，记录队列长度、扩展启动时间、查询 P95 延迟、总 Credits 和低谷空闲成本。分别测试扩大单集群规格与增加集群数，观察哪种配置改善了真实瓶颈。

## 场景分析

月末有大量分析师同时刷新风险看板，查询本身不慢，但排队时间明显上升。先从 Warehouse Load 和 Query History 区分执行时间与排队时间；若主要是并发排队，再比较增加集群数与拆分 BI/ETL Warehouse 的效果。测试应记录 P95 延迟、扩容启动时间和总 Credits，不能把多集群当作修复低效 SQL 的办法。

## 自测

1. 是否区分单查询慢与并发排队？
2. 是否观察 Scaling Policy 的扩展和收缩行为？
3. 是否把多集群成本纳入 SLO 评估？
4. 是否与工作负载隔离一起设计？

## 参考资料

- [Multi-cluster Warehouses](https://docs.snowflake.com/en/user-guide/warehouses-multicluster)
- [Warehouse Overview](https://docs.snowflake.com/en/user-guide/warehouses-overview)
