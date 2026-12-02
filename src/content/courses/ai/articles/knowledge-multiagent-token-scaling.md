# 多智能体 Token 扩展与动态搜索（vs 静态 RAG / 单 Agent）

增加 Agent 数量往往也会增加上下文重复、任务交接和结果汇总的 Token 成本。多 Agent 的价值应来自额外搜索和独立验证带来的质量提升，而不是简单让更多模型同时说话。

## 静态 RAG、单 Agent 和多 Agent

静态 RAG 在请求到来时检索一批候选文档，路径清晰、成本较低。单 Agent 可以根据证据缺口动态调整搜索，但所有步骤仍由一个执行主体协调。多 Agent 可以并行调查不同子问题或独立检查结果，但需要管理多个上下文和状态。

## Token 成本怎样增长

若每个子 Agent 都收到完整任务历史和所有检索片段，系统会重复发送大量 Token。随着子 Agent 数量和轮次增加，输入上下文、输出总结和协调消息都可能增长。

可以只传递任务所需的证据引用、摘要和结构化状态，而不是把全部原始材料复制给每个 Agent。必要时让子 Agent 独立检索自己的材料，再回传来源和结论。

## 用边际收益决定是否扩展

对同一组问题比较静态 RAG、单 Agent 动态搜索和多 Agent 协作的质量、Token、延迟和失败率。只有当多 Agent 的新增证据或验证收益足以抵消成本时，才值得采用。

## 自测

1. 多 Agent 为什么可能显著增加输入 Token？
2. 如何减少子 Agent 之间重复传递上下文？
3. 什么时候静态 RAG 或单 Agent 比多 Agent 更合适？

## 参考资料

- [Multi-Agent Debate](https://arxiv.org/abs/2305.14325)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [Lost in the Middle](https://arxiv.org/abs/2307.03172)

## 用同一组任务测量扩展收益

可以准备一组需要跨来源核对的研究问题，分别运行静态 RAG、单 Agent 搜索和多 Agent 并行调查。固定底层模型和证据库，记录最终正确率、关键来源覆盖率、总输入/输出 Token、端到端 P95 和调用失败率。比较时不能让多 Agent 拥有更多搜索时间却把结果解释成纯架构收益。

若多 Agent 只增加了重复引用，来源覆盖没有提升，通常说明任务分解缺乏互补性。若并行调查找到单 Agent 漏掉的独立来源，再由不同角色核验冲突，则额外成本可能值得。

Token 预算应按任务分配，并限制子 Agent 递归委派；否则一个复杂问题可能演化成大量摘要再摘要，关键证据反而越来越远。
