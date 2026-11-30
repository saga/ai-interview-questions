# Replication Group 与 Failover Group 设计

## 复制了数据库，为什么还缺少应用运行对象

跨区域复制后，目标账户拥有数据库，但应用所需的其他对象、用户、授权、集成和连接配置未必全部存在。Replication Group 和 Failover Group 的对象范围、刷新方式和提升权限有明确边界。

## 两类 Group 的定位

Replication Group 用于按策略复制选定对象；Failover Group 进一步支持在故障场景下提升目标端服务能力。它们不是把整个账户无差别镜像，也不是所有对象都能复制。对象支持范围、账户版本和区域条件需要逐项核对。

## 对象清单要覆盖依赖

除了数据库，还要检查 Warehouse、Role、User、Network Policy、Integration、Stage、Pipe、Task、External Function 和应用连接。某些外部资源需要在目标环境重新配置。不要假设对象出现在复制清单就意味着外部依赖已可用。

## 刷新与提升流程

定义刷新频率、允许延迟、监控和告警；目标端提升需要审批和执行顺序；恢复主区域后要明确反向同步、冲突处理和重新切换策略。故障切换不是简单地修改 DNS。

## 自测

1. Replication Group 和 Failover Group 在故障恢复中的职责有什么区别？
2. 为什么数据库对象复制成功仍不足以恢复完整应用？
3. 主区域恢复后，如何避免双写和数据分叉？

## 参考资料

- [Database Replication](https://docs.snowflake.com/en/user-guide/database-replication-intro)
- [Failover Groups](https://docs.snowflake.com/en/user-guide/account-replication-failover)

## 对象清单与切换顺序

切换计划应按依赖顺序处理身份与 Role、数据库和共享对象、Warehouse 与任务、外部集成、应用连接和消费者验证。对于需要目标端重新创建的网络策略、密钥、通知和外部服务，要提前准备自动化脚本。切换后冻结原主区域写入，确认目标端成为唯一写入点，再启动消费者，避免两端同时接受更新造成数据分叉。
