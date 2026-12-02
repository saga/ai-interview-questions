# Agent 执行循环

Agent 的执行循环是一个持续推进状态的过程。模型接收当前目标和状态，给出下一步动作；运行时执行动作并返回结果；模型再根据新观察决定继续还是结束。

## Observe、Decide、Act

可以把一次循环拆成三个部分：读取当前状态（Observe）、选择下一步动作（Decide）、执行动作并记录结果（Act）。工具调用成功、失败或超时，都会成为下一轮上下文的一部分。

关键在于“动作结果”必须来自真实运行时。模型说“文件已经保存”不代表文件真的存在；只有工具返回了成功结果并且状态已持久化，任务才能进入已完成状态。

## 循环需要明确停止条件

常见停止条件包括模型返回最终答案、达到最大步数、预算耗尽、用户取消、工具不可恢复失败或触发人工审批。若只有“模型觉得完成了”这一种条件，Agent 可能提前结束，也可能陷入反复调用。

## 为什么要保存每一步

执行记录应包含输入状态、模型决策、工具参数、工具结果、耗时、错误和状态变更。进程崩溃后，系统可以根据已提交的结果恢复，而不是从头猜测哪些操作已经发生。

## 自测

1. Agent Loop 的每一轮包含哪些核心阶段？
2. 为什么模型生成“操作已完成”不能当作执行成功证据？
3. 运行时应有哪些停止条件和持久化信息？

## 参考资料

- [ReAct](https://arxiv.org/abs/2210.03629)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [LangGraph: Persistence](https://docs.langchain.com/oss/javascript/langgraph/persistence)
