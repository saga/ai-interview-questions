# Agent 基础

一个聊天模型通常收到输入、生成回答，然后结束。Agent 则要围绕一个目标持续执行：判断下一步要做什么、调用工具、观察结果、根据结果调整计划，直到任务完成或触发停止条件。

## Workflow 和 Agent 的区别

Workflow 的步骤和分支通常由代码预先定义。Agent 把部分下一步选择交给模型，根据当前状态决定调用哪个工具或采取什么动作。两者可以组合：确定性流程负责业务边界，Agent 负责处理模糊任务和动态选择。

## Agent 由哪些部分构成

通常包括模型、工具、指令、上下文、状态存储、执行循环和策略控制。模型负责理解与选择；工具负责读取或改变外部世界；状态记录已完成步骤和未完成事项；策略层决定哪些操作允许执行。

Agent 的能力不只取决于模型。工具描述不清、状态不可靠、超时没有处理，都会让一个强模型表现得很差。

## 什么任务适合 Agent

任务步骤不固定、需要从外部环境获取信息、过程中可能根据结果改变计划时，Agent 有价值。若任务步骤固定、结果可确定，普通程序或 Workflow 通常更便宜、可测和可靠。

## 自测

1. Workflow 与 Agent 在下一步决策方式上有什么区别？
2. 为什么 Agent 的能力不只取决于底层模型？
3. 哪些任务更适合用确定性 Workflow，而不是 Agent？

## 参考资料

- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
