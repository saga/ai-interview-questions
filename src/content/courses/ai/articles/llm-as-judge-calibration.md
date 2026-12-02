# LLM-as-a-Judge 校准与偏差控制

LLM Judge 能扩大开放式文本和 Agent 轨迹的评估规模，但它本身也是一个需要验证的测量工具。若不校准，Judge 可能偏爱更长的回答、固定位置的候选或符合自身措辞风格的内容。

## 从 Rubric 开始

Rubric 应包含明确、可观察的分项标准和锚定样例。例如正确性、证据支持、完整性、简洁性和安全性分别评分，避免一个模糊的“整体质量”让 Judge 自由发挥。

## 用人工标签校准

准备由专家标注的样本，测量 Judge 与人工判断的一致性，并分析分歧。只看平均一致率不够：Judge 可能在常见问题上准确，却在高风险或长尾类别上失效。

## 位置和长度偏差

成对比较时交换候选顺序，检查偏好是否翻转；比较回答长度差异，判断 Judge 是否总偏好更长回答。对 Agent 轨迹，还应防止 Judge 因步骤多、解释详细而高估执行质量。

## 防止 Judge 被优化对象操纵

当候选系统知道评分标准后，可能学会迎合 Judge，而不是真正完成任务。使用独立留出集、不同模型交叉评审、确定性检查和周期性人工复核，可以降低风险。

## 自测

1. 一个好的 Judge Rubric 应具备哪些特征？
2. 如何通过交换候选顺序检测 Position Bias？
3. 为什么 Judge 需要独立留出集和人工校准？

## 参考资料

- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685)
- [G-Eval: NLG Evaluation using GPT-4](https://arxiv.org/abs/2303.16634)
- [Prometheus: Inducing Fine-grained Evaluation Capability](https://arxiv.org/abs/2310.08491)
