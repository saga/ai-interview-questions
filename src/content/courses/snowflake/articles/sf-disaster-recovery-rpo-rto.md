# RPO、RTO 与 Snowflake 灾备目标

## “有复制”为什么不等于“能恢复”

业务连续性评审中，平台团队展示了跨 Region 数据库复制。业务负责人追问：区域故障后多久可以恢复查询？最多会丢失多少数据？团队却只回答“复制一直在运行”。复制状态不是业务恢复目标。

RPO（Recovery Point Objective）描述可接受的数据丢失时间范围；RTO（Recovery Time Objective）描述恢复业务服务所需时间。二者应按业务流程、数据类型和影响评估，而不是由数据库团队单独设定。

## 从业务服务拆解恢复链

一个财富管理应用依赖 Snowflake 表、Warehouse、Role、Network Policy、Storage Integration、外部 API、BI 连接和应用配置。即使数据库已复制，若目标账户缺少权限、网络和外部依赖，应用仍不能恢复。

将服务拆成数据、计算、身份、网络、集成和消费者六个部分，为每部分定义恢复步骤和证据。区分可重建对象与不可丢失数据。

## 选择恢复机制

Time Travel 适合保留窗口内的逻辑恢复；复制和 Failover Group 面向跨账户/区域的灾备；克隆适合测试和快速隔离验证，但不是独立备份。具体对象支持和复制限制必须按当前官方文档确认。

## 演练而不是只看仪表盘

定期演练提升目标账户、切换连接、验证角色权限、运行关键查询、检查数据新鲜度和恢复外部集成。记录真实 RPO/RTO、缺失步骤和人工依赖。未演练过的恢复计划只能算设计文档。

## 自测

1. RPO 和 RTO 分别回答什么业务问题？
2. 数据库复制完成但应用仍不能登录，说明还缺哪些恢复步骤？
3. 为什么必须通过演练验证恢复目标？

## 参考资料

- [Database Replication](https://docs.snowflake.com/en/user-guide/database-replication-intro)
- [Failover Groups](https://docs.snowflake.com/en/user-guide/account-replication-failover)