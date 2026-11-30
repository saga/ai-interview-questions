# Multi-cluster Warehouse 与并发隔离

## 报表高峰期排队，扩大单集群规格一定有效吗

早上 9 点大量分析师同时打开仪表盘，查询开始排队。单个查询本身并不慢，问题是并发请求超过当前集群处理能力。此时要区分“单条查询需要更多资源”和“同时有太多查询竞争资源”。

Multi-cluster Warehouse 可以在适用配置下增加集群数量，以处理并发负载；它不是让单条查询自动获得多个集群的资源。单集群扩容和多集群扩展解决不同问题。

## 选择策略

先看 Query History 的排队、并发和执行时间，再检查 Warehouse Load。若单条查询运行慢，先优化 SQL 或规格；若大量查询因并发等待，评估 Multi-cluster 和 Scaling Policy。最小/最大集群数、启动延迟、自动暂停和成本预算都要纳入。

## 隔离工作负载

ETL、BI、数据科学和 ad-hoc 查询可使用独立 Warehouse，减少互相争抢。隔离并不意味着数据复制；多个 Warehouse 仍可访问相同持久化数据。资源隔离要配合 Role、Resource Monitor 和成本归属。

## 验收

模拟高峰并发，记录排队时间、并发、启动扩展时间、总 credits 和 SLO。不要只看峰值速度，也要看低谷时是否产生空闲成本。

## 场景推演：生产数据中的边界与验证

假设月末有交互式风险查询、批量估值和数据科学回填同时运行，单集群 Warehouse 的队列时间明显上升。Multi-cluster 可以增加并发服务能力，但不会自动缩短单条低效 SQL，也会增加计算消耗。先从 Query History 区分执行时间与排队时间，再按工作负载分组观察峰值并发和自动扩缩容行为；如果主要瓶颈是 Join 扫描或 Spill，应先优化查询，只有排队证据充分时才调整集群数。

## 自测

1. Multi-cluster 主要解决单查询慢还是并发排队？
2. 为什么独立 Warehouse 不需要复制底层表数据？
3. 如何判断增加集群带来的 SLO 改善是否值得成本？

## 参考资料

- [Multi-cluster Warehouses](https://docs.snowflake.com/en/user-guide/warehouses-multicluster)
- [Warehouse Overview](https://docs.snowflake.com/en/user-guide/warehouses-overview)

## 容量规划与扩展策略验证

先建立高峰基线：同时提交典型 BI 查询，记录队列长度、启动新集群的等待时间、查询 P95 延迟和总 Credits。随后分别测试扩大单集群规格与增加集群数，观察哪种配置改善了真实瓶颈。若查询本身扫描和 Join 计算很重，多集群可能只增加并行承载能力，并不会缩短单条 SQL 的执行时间。还要验证 Scaling Policy 在突发流量结束后能否及时收缩，避免低谷时持续支付多集群成本。
