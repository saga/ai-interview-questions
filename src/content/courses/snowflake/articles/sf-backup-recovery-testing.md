# 备份恢复测试与恢复证据

## 有备份文件，为什么仍不能证明可以恢复

备份任务每天成功，真正需要恢复时却发现密钥不可用、目录缺失、数据版本不一致或权限不足。备份成功只说明数据被写出，不说明业务系统能够恢复。

## 明确恢复对象

Snowflake 的 Time Travel、Fail-safe、Clone 和复制服务分别承担不同目的。它们不能简单统称为备份。架构文档应列出每类数据的恢复来源、保留期、恢复角色、依赖对象和目标 RPO/RTO。

## 测试完整恢复路径

选择代表性数据库或数据产品，在隔离账户/Schema 中恢复；验证对象、数据行、权限、任务、集成和消费者连接；记录恢复时间和差异。对外部 Stage 和集成，确认凭证、网络与通知路径也可恢复。

## 证据管理

保存演练时间、对象范围、恢复 Query ID、结果校验、实际 RPO/RTO、问题和整改 Owner。不能只保存一张“成功”截图。恢复证据应能让另一位工程师按步骤重现。

## 自测

1. 为什么备份任务成功不代表应用可恢复？
2. Time Travel、Fail-safe 和复制各自解决什么问题？
3. 恢复演练应保存哪些可复核证据？

## 参考资料

- [Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel)
- [Fail-safe](https://docs.snowflake.com/en/user-guide/data-failsafe)
- [Database Replication](https://docs.snowflake.com/en/user-guide/database-replication-intro)

## 恢复测试的验收指标

一次有效演练至少记录实际恢复时间、恢复点数据延迟、关键对象完整性、角色权限、任务可执行性和消费者连接结果。对金融数据还要做控制总额和关键业务样本对账。若只能恢复表而不能恢复外部集成或应用连接，应明确记录服务尚未恢复，不应把演练标记为完整成功。
