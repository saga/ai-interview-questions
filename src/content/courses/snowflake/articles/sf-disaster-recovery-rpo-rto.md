# RPO、RTO 与 Snowflake 灾备目标

业务连续性评审中，平台团队展示了跨 Region 数据库复制。业务负责人追问：区域故障后多久可以恢复查询？最多会丢失多少数据？团队却只回答“复制一直在运行”。复制状态不是业务恢复目标。

RPO（Recovery Point Objective）描述可接受的数据丢失时间范围；RTO（Recovery Time Objective）描述恢复业务服务所需时间。两者应按业务流程、数据类型和影响评估，而不是由数据库团队单独设定。

## 从业务服务拆解恢复链

一个财富管理应用可能依赖 Snowflake 表、Warehouse、Role、Network Policy、Storage Integration、外部 API、BI 连接和应用配置。即使数据库已复制，若目标账户缺少权限、网络和外部依赖，应用仍不能恢复。

将服务拆成数据、计算、身份、网络、集成和消费者六个部分，为每部分定义恢复步骤和证据。区分可重建对象与不可丢失数据。还要明确谁能批准切换、谁负责 DNS/连接更新、谁验证业务结果。

## 选择合适的恢复机制

Time Travel 适合保留窗口内的逻辑恢复；复制和 Failover Group 面向跨账户或区域的灾备；Zero-Copy Clone 适合测试和快速隔离验证，但不是独立备份。具体对象支持范围、复制限制和许可依产品配置而定，应以当前官方文档为准。

## 把 RPO/RTO 写成可验证目标

例如，某风险数据产品要求 RPO 不超过 30 分钟、RTO 不超过 2 小时。要继续拆解：复制延迟是否满足 RPO？切换权限和网络是否准备好？Warehouse 是否有容量？BI 和 Agent 是否能连接目标账户？恢复后如何确认数据完整？

若只验证数据库可查询，而没有验证下游消费者，不能声称整个业务服务达到 RTO。

## 演练而不是只看仪表盘

定期演练提升目标账户、切换连接、验证角色权限、运行关键查询、检查数据新鲜度和恢复外部集成。记录真实 RPO/RTO、缺失步骤和人工依赖。未演练过的恢复计划只能算设计文档。

## 案例：复制完成但业务仍不可用

主区域故障后，目标区域数据库对象已复制，但应用连接仍指向原账户，服务账号也没有目标账户的 Role。平台团队完成 Failover 后，业务仍无法查询。演练应把连接切换、身份授权、Warehouse 容量和业务验证纳入同一 Runbook。

## 自测

1. RPO 和 RTO 是否由业务 Owner 确认？
2. 恢复范围是否包括身份、网络、集成和消费者？
3. 是否演练了授权、连接切换和数据对账？
4. 是否记录实际恢复时间和数据延迟？

## 参考资料

- [Database Replication](https://docs.snowflake.com/en/user-guide/database-replication-intro)
- [Failover Groups](https://docs.snowflake.com/en/user-guide/account-replication-failover)
