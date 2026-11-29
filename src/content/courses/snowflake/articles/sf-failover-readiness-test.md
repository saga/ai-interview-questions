# Failover Readiness 与切换演练

## 故障切换按钮存在，为什么仍不能立即切换

灾备账户状态正常，但没有人确认目标端 Role、Warehouse、网络、应用连接和外部集成。切换后数据可查询，却没有报表服务。Failover Readiness 要验证的不只是复制状态，而是业务服务能否在目标环境完整运行。

## 准备清单

定义触发条件、决策人、目标账户、数据新鲜度、切换顺序、连接变更、权限检查、消费者验证和回切方案。明确谁有权执行 Failover，避免多团队同时操作。

## 演练过程

先验证复制延迟和目标对象；执行受控提升；切换应用连接；用真实服务身份运行关键查询；检查数据时间点、行数和关键金额；验证告警和审计；记录实际 RTO。演练结束后按计划恢复主区域，确认不会双写。

## 关键风险

目标账户中的集成可能需要重新配置；复制数据可能落后于业务要求；客户端缓存和 DNS 传播会延迟切换；权限过宽或缺失都会影响安全和可用性。

## 自测

1. 为什么复制延迟正常仍不足以证明 Failover Ready？
2. 切换后应优先验证哪些业务路径？
3. 回切主区域时如何避免双写和数据冲突？

## 参考资料

- [Failover Groups](https://docs.snowflake.com/en/user-guide/account-replication-failover)
- [Database Replication](https://docs.snowflake.com/en/user-guide/database-replication-intro)