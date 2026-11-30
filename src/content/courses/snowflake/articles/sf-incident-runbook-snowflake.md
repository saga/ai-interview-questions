# Snowflake 生产事件响应与 Runbook

## 先恢复业务，还是先找到根因

关键报表突然超时，交易摄取延迟，或敏感数据查询异常。事件响应要先明确影响范围和安全风险，再选择恢复动作。不要在证据不足时直接扩大 Warehouse、重建表或授予管理员权限。

## Runbook 的结构

每类事件记录告警信号、业务影响、初始检查、证据查询、临时缓解、根因分析、恢复验证和升级联系人。常见事件包括 Warehouse 排队、Pipe 停止、Stream Stale、Task 失败、权限拒绝、成本突增和跨区域故障。

## 证据采集

记录账户、Region、Role、Warehouse、Query ID、Task/Graph Run ID、Stage 文件、数据批次和时间窗口。注意日志与 Account Usage 的延迟，必要时使用更及时的查询接口。不要把截图作为唯一证据。

## 恢复后验证

确认数据完整性、业务控制总额、关键指标、访问权限和下游消费者。任务恢复成功不代表数据正确；Warehouse 正常也不代表报表口径没有变化。

## 自测

1. 关键报表超时，为什么不应第一步就扩大 Warehouse？
2. Stream Stale 事件恢复时必须保留哪些证据？
3. 事件关闭前为什么要做业务数据对账？

## 参考资料

- [Query History](https://docs.snowflake.com/en/user-guide/ui-query-history)
- [Task History](https://docs.snowflake.com/en/sql-reference/functions/task_history)
- [Snowpipe Monitoring](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro)

## 事件关闭标准

关闭事件前确认临时缓解和永久修复已区分，受影响数据已经补算或明确无需补算，关键消费者完成业务验证，监控阈值能够发现同类问题。若根因仍未确认，应保留未解决假设和后续调查任务。不要仅因告警恢复或 Task 状态变绿就关闭事件。
