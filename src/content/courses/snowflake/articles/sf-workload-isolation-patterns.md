# ETL、BI 与临时分析的工作负载隔离

## 为什么一个批处理会拖慢所有人的报表

早上 8 点，批量 ELT 启动后，BI 用户查询开始排队。团队把所有任务放在一个 Warehouse，导致批处理和交互式查询竞争同一计算容量。Snowflake 的计算与存储分离允许多个 Warehouse 访问同一持久化数据，因此可以通过计算资源隔离减少相互影响。

## 按工作负载划分 Warehouse

常见划分包括 ETL Warehouse、BI Warehouse、Data Science Warehouse 和 Ad-hoc Warehouse。每个仓库配置独立规格、自动暂停、自动恢复和监控，并通过 Role 控制谁能使用。不要按团队名称无限创建仓库；隔离粒度应与并发、SLO、成本归属和运维能力相匹配。

## 隔离不等于完全没有共享瓶颈

不同 Warehouse 不共享同一计算集群，但仍可能竞争账户级服务、云存储吞吐或下游系统资源。若 BI 查询扫描同一张大表，物理数据布局仍会影响性能。隔离只是控制面的一部分。

## 如何验收

对比隔离前后的排队时间、查询延迟、Warehouse Load 和 credits。检查一个工作负载突增时，其他工作负载是否保持 SLO。若成本上升但排队没有改善，应检查是否错误划分或规格过大。

## 场景推演：生产数据中的边界与验证

假设风险团队的盘中限额查询与数据科学团队的大规模训练共享同一 Warehouse，训练任务突发扫描会使交互查询排队。可以按延迟目标和资源特征拆分 Warehouse，并通过 Role、Resource Monitor 与任务调度约束消费；但过度拆分会造成闲置容量和成本碎片。先用 Query History 标注工作负载、峰值并发和 SLA，再比较独立 Warehouse 与共享方案的排队时间、利用率和费用。

## 自测

1. 为什么多个 Warehouse 可以访问同一张表而不共享彼此的计算容量？
2. Warehouse 隔离能否解决微分区裁剪差的问题？
3. 如何判断应该按团队还是按工作负载划分 Warehouse？

## 参考资料

- [Warehouse Overview](https://docs.snowflake.com/en/user-guide/warehouses-overview)
- [Multi-cluster Warehouses](https://docs.snowflake.com/en/user-guide/warehouses-multicluster)

## 从共享仓库迁移到隔离仓库

迁移前先按 Query Tag、用户、Role 和执行时段识别工作负载，再为关键 ETL、BI 和临时分析分配目标 Warehouse。将连接配置和 Role Grant 一起迁移，避免只创建仓库却没有消费者使用。观察迁移后各仓库的空闲时间、排队和单位成本；若一个仓库长期空闲而另一个持续排队，说明隔离边界需要重新调整。
