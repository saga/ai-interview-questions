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
