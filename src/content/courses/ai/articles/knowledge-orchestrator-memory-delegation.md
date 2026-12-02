# Orchestrator-Worker 状态持久化与任务边界界定

Orchestrator-Worker 模式由一个协调 Agent 拆解任务并委派给 Worker。它看起来像一个主管带多个执行者，但工程关键不在角色比喻，而在状态所有权、任务合同和故障恢复。

## 谁拥有最终状态

Orchestrator 应维护全局目标、任务分解、依赖关系和最终完成状态。Worker 拥有自己的局部执行上下文和子任务产物。Worker 不应随意修改其他 Worker 的状态，也不应绕过 Orchestrator 改变全局计划。

## 任务边界要可判定

委派请求应定义输入、输出 Schema、截止时间、预算、允许工具和成功条件。若 Worker 返回“已完成”却没有产物或证据，Orchestrator 无法判断结果是否可用。

## 崩溃恢复

任务状态应持久化，包括已分派、运行中、完成、失败和取消。Worker 崩溃后可以根据租约过期回收任务；但有副作用的操作必须具备幂等键或可查询结果，避免重试造成重复写入。

## 自测

1. Orchestrator 与 Worker 分别拥有哪类状态？
2. 为什么子任务需要可判定的成功条件和输出 Schema？
3. Worker 崩溃后如何安全恢复任务而不重复执行副作用？

## 参考资料

- [LangGraph: Persistence](https://docs.langchain.com/oss/javascript/langgraph/persistence)
- [Temporal: Durable Execution](https://docs.temporal.io/)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)

## 租约和幂等键解决的不是同一个问题

假设 Worker 领取一个“生成部署变更”的任务后进程崩溃。租约让任务在一段时间没有心跳后可以被重新领取，避免任务永久卡在 running；但如果 Worker 已经把变更提交到远端仓库，只是提交结果没有写回状态库，单靠租约会导致第二个 Worker 再提交一次。

因此，任务租约负责回收失联执行者，幂等键负责识别重复副作用，操作查询负责确认外部系统到底发生了什么。三者要组合使用。状态机还应保留 attempt 次数、最后心跳、输出产物引用和失败原因，才能判断是安全重试还是需要人工调查。

Orchestrator 的状态是整个任务的事实来源；Worker 的本地记忆只能辅助执行，不能覆盖已提交的全局状态。
