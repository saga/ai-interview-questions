# Replication Group 与 Failover Group 设计

跨区域复制后，目标账户拥有数据库，但应用所需的其他对象、用户、授权、集成和连接配置未必全部存在。Replication Group 和 Failover Group 的对象范围、刷新方式和提升权限有明确边界。灾备设计不能把“数据库复制成功”当作完整应用已恢复。

## 两类 Group 的定位

Replication Group 用于按策略复制选定对象；Failover Group 进一步支持在故障场景下提升目标端服务能力。它们不是把整个账户无差别镜像，也不是所有对象都能复制。对象支持范围、账户版本和区域条件需要逐项核对。

## 对象清单要覆盖依赖

除了数据库，还要检查 Warehouse、Role、User、Network Policy、Integration、Stage、Pipe、Task、External Function 和应用连接。某些外部资源需要在目标环境重新配置。不要假设对象出现在复制清单就意味着外部依赖已可用。

为每项对象记录是否支持复制、刷新延迟、目标端所需配置、Owner 和验收步骤。对不支持复制的对象，提前准备部署脚本和凭证切换流程。

## 刷新与提升流程

定义刷新频率、允许延迟、监控和告警；目标端提升需要审批和执行顺序；恢复主区域后要明确反向同步、冲突处理和重新切换策略。故障切换不是简单地修改 DNS。

切换顺序应考虑身份与 Role、数据库和共享对象、Warehouse 与任务、外部集成、应用连接和消费者验证。切换后冻结原主区域写入，确认目标端成为唯一写入点，再启动消费者，避免两端同时接受更新造成数据分叉。

## 案例：复制成功但目标端任务无法运行

数据库对象已复制，但 Task 依赖的 Warehouse、外部 Stage 或通知集成没有在目标端准备好。目标端查询正常，数据管道却无法恢复。解决方式是将外部依赖纳入灾备清单，并在演练中使用真实服务身份执行端到端任务。

## 自测

1. 是否明确复制对象范围和不支持对象？
2. 是否为外部依赖准备目标端配置？
3. 切换和回切是否有单一决策人及执行顺序？
4. 是否防止主备两端同时写入？

## 参考资料

- [Database Replication](https://docs.snowflake.com/en/user-guide/database-replication-intro)
- [Failover Groups](https://docs.snowflake.com/en/user-guide/account-replication-failover)
