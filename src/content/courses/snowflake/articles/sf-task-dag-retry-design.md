# Task DAG、重试与故障恢复设计

## 一个任务失败，为什么下游任务仍可能运行

每日结算依赖交易清洗、汇率转换、持仓汇总和财务报表。若只创建四个定时 Task，它们可能按各自时间触发，而不是按业务依赖顺序执行。Task Graph 通过显式 AFTER 关系表达 DAG，只有依赖关系正确，调度才符合预期。

## 用依赖而不是时间猜顺序

根 Task 可以按时间或事件触发，子 Task 通过 AFTER 指向前置 Task。多个前置任务可以汇合到一个下游 Task。创建顺序和名称不会自动形成依赖。应明确哪个节点是 root、哪些节点并行、哪里需要汇合，以及失败时哪些节点应停止。

## 重试必须幂等

任务重试可能重新执行已经部分完成的业务步骤。目标表更新应具备批次键和幂等逻辑；外部 API 调用要使用幂等键；文件输出应有明确覆盖或版本策略。不能假设“Task 失败”意味着没有产生任何副作用。

## 运行证据

通过 TASK_HISTORY、GRAPH_RUN_GROUP_ID、ATTEMPT_NUMBER 和 Query History 关联一次图运行。失败后先定位具体 Task、SQL 错误、执行角色和输入批次，再决定重试当前节点还是整条图。修改图定义后，不应假设旧运行会按新结构重试。

## 自测

1. 四个 Task 各自定时，为什么不能保证结算顺序？
2. 某 Task 写入目标表后在更新批次状态前失败，重试会发生什么？
3. 如何用 Graph Run 与 Attempt 信息区分初次执行和重试？

## 参考资料

- [Introduction to Tasks](https://docs.snowflake.com/en/user-guide/tasks-intro)
- [Task Graphs](https://docs.snowflake.com/en/user-guide/tasks-graphs)