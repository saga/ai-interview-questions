# 多智能体系统

多 Agent 系统把任务交给多个具有不同提示、工具或上下文的 Agent 协作完成。它的价值可能来自角色专业化、并行搜索或独立审查；代价则是更多模型调用、状态同步、通信和故障路径。

## 为什么需要多个 Agent

一个 Agent 处理研究、另一个验证证据、第三个组织报告，可能比一个 Agent 在同一上下文里做所有事情更清晰。但角色拆分并不自动带来质量提升：若任务本身简单，多 Agent 只会增加 Token 成本和延迟。

## 协作拓扑

常见模式包括 Supervisor 调度 Worker、并行子任务汇总、流水线式处理和共享状态协作。选择拓扑时要明确谁拥有最终状态、谁能修改结果、冲突如何解决，以及失败时是否能重试。

## 防止成本失控

限制子 Agent 数量、调用深度和 Token 预算；并行任务设置超时；对子任务输出定义结构化合同；对共享文件和数据库写入使用租约或事务。不能允许子 Agent 无限递归委派。

## 什么时候不该用

任务步骤固定、没有独立子问题、需要严格确定性或预算很紧时，单 Agent 或普通 Workflow 通常更合适。

## 自测

1. 多 Agent 相对单 Agent 的主要收益和成本是什么？
2. Supervisor 模式需要明确哪些状态与责任边界？
3. 如何防止多 Agent 系统出现无限委派和成本失控？

## 参考资料

- [Multi-Agent Debate](https://arxiv.org/abs/2305.14325)
- [AutoGen](https://arxiv.org/abs/2308.08155)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
