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
## 前十五分钟先建立共同事实

事件刚发生时，团队最容易陷入各自猜测：数据工程师认为 Warehouse 太小，平台团队怀疑网络，业务团队只知道报表没更新。Runbook 的第一步不是执行修复，而是建立一个所有团队认可的事件事实集。

记录账户与 Region、受影响数据库和 Schema、业务服务、开始时间、当前 Role、Warehouse、Query ID 或 Task/Graph Run ID、最后一次成功时间，以及受影响的数据批次。明确当前影响是查询变慢、数据延迟、数据缺失、访问被拒绝，还是成本异常。把用户报告的现象与已验证的技术事实分开记录。

## 按症状选择证据，不要把所有视图都查一遍

| 症状 | 第一组证据 | 接下来要区分的原因 |
| --- | --- | --- |
| 查询排队或变慢 | Query History、Query Profile、Warehouse Load | 排队、扫描量、Spilling、并发或 SQL 回归 |
| Snowpipe 延迟 | Pipe 状态、Load History、Stage 文件清单 | 文件未到、通知未送达、加载失败或格式错误 |
| Stream 变为 Stale | Stream 元数据、源表保留窗口、消费 Task 历史 | 消费停滞、保留期耗尽或任务依赖中断 |
| Task Graph 失败 | Graph Run、Attempt、Query ID、前置 Task 状态 | 单节点失败、依赖失败、超时或重复副作用 |
| 权限突然被拒绝 | CURRENT_ROLE、Grant、最近授权变更、Access History | Role 上下文变化、对象所有权/授权变化或策略生效 |
| 成本突增 | Warehouse 使用、Serverless Usage、Query Attribution | 计算规格、运行时长、自动恢复或服务用量变化 |

Account Usage 视图可能有数据延迟。事件正在发生时，先使用更及时的历史查询接口和当前对象状态；事后再用 Account Usage 做完整归因。不要因为某个延迟视图暂时没有记录，就断言请求没有发生。

## 缓解动作要与根因假设对应

若 Warehouse 排队，临时扩大容量或隔离负载可能缓解等待，但必须同时观察执行时间和 Credit 消耗；若查询扫描量异常，扩大 Warehouse 不一定减少扫描，应检查 Query Profile、过滤条件和 Join；若 Pipe 因文件格式错误停止，恢复计算资源没有帮助；若授权被撤销，重试也不会自行恢复权限。

生产修复应记录执行人、审批、开始结束时间、变更内容和回滚条件。涉及重放时，先确定批次幂等键和已成功写入范围，避免把“恢复任务”变成重复入账。

## 事件结束不等于告警消失

关闭事件前，业务负责人应确认报表或交易结果恢复；数据负责人应完成行数、金额或关键控制总额对账；平台团队应确认任务、监控和权限状态；服务负责人应确认客户沟通和后续风险。若根因仍未证实，应将事件标记为已恢复但待根因分析，而不是编造一个确定结论。

复盘要回答三个问题：为什么监控没有更早发现、为什么恢复动作花了这么久、哪些证据或自动化可以减少下一次排查时间。整改项必须有 Owner、期限和验证方式。
