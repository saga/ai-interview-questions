# 多智能体角色专业化

多 Agent 角色分工的价值，在于让不同子任务拥有不同上下文、工具和成功标准。研究 Agent 可以专注搜索证据，审查 Agent 可以检查来源和逻辑，写作 Agent 可以组织最终报告。角色名称本身并不会带来专业能力，真正重要的是任务边界和评估标准。

## 专业化应该来自输入与工具差异

若两个 Agent 使用相同模型、相同上下文、相同工具，只是 Prompt 分别写“你是专家 A”和“你是专家 B”，它们的行为可能高度重叠。更有效的分工是让它们拿到不同资料、不同工具权限或不同输出合同。

## 交接需要明确

每个子 Agent 应返回结论、证据、未解决问题和置信边界。主 Agent 不应只接收一段结论文本，而要能回到原始证据核验。否则专业分工只是把黑箱拆成多个黑箱。

## 专业化与冗余

高风险任务可以让独立审查 Agent 检查主 Agent 结果，但如果两个 Agent 的训练数据和推理路径高度相似，它们可能犯同样的错误。应使用独立验证规则、外部数据或确定性检查补足模型间相关性。

## 自测

1. 为什么角色 Prompt 本身不足以形成真正的专业化？
2. 子 Agent 应在交接结果中包含哪些内容？
3. 为什么两个不同 Agent 名称不代表错误判断相互独立？

## 参考资料

- [AutoGen: Enabling Next-Gen LLM Applications](https://arxiv.org/abs/2308.08155)
- [CAMEL: Communicative Agents for Mind Exploration](https://arxiv.org/abs/2303.17760)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
