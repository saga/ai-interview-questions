# DPO 直接偏好优化

RLHF 的经典流程需要训练 Reward Model，再用 PPO 等强化学习方法优化语言模型。Direct Preference Optimization（DPO）提出另一条路径：直接使用偏好成对数据优化策略，不必显式训练一个单独的奖励模型。

## 偏好数据长什么样

每条样本通常包含一个 Prompt、一个更受偏好的回答（chosen）和一个较差回答（rejected）。模型要提高 chosen 相对于 rejected 的概率，同时不能无限偏离参考策略。

DPO 的目标来自一个特定的 KL 约束奖励最大化推导。它把隐式奖励写成策略与参考模型的 log probability ratio，再把成对偏好转化为分类式损失。

## 为什么不是“简单提高好答案概率”

若只最大化 chosen 的似然，模型可能忽略 rejected 的相对关系，并过拟合有限的好答案。DPO 同时考虑 chosen 和 rejected，并用参考模型约束策略变化。

实际训练仍需调节 beta、学习率、序列长度和数据质量。偏好标签噪声、答案长度差异和训练集覆盖偏差都会影响结果。

## 什么时候适合 DPO

若已有可靠的成对偏好数据，希望用相对简单的流程进行偏好优化，DPO 很有吸引力。若任务需要在线探索、环境交互或复杂奖励分解，传统 RL 或其他在线优化方法仍可能更合适。

DPO 并不自动解决偏好数据偏差，也不保证事实性提升。要用独立评测确认优化效果。

## 自测

1. DPO 与经典 RLHF 流程相比省去了哪个显式组件？
2. 为什么 DPO 需要 rejected 回答，而不只是 chosen？
3. 为什么 DPO 仍会受到偏好数据偏差影响？

## 参考资料

- [Direct Preference Optimization](https://arxiv.org/abs/2305.18290)
- [Training Language Models to Follow Instructions with Human Feedback](https://arxiv.org/abs/2203.02155)
- [Hugging Face TRL: DPO Trainer](https://huggingface.co/docs/trl/dpo_trainer)

## 一个偏好对为什么比单条好答案更有信息

给同一个 Prompt，回答 A 正确说明“先检查订单状态，再决定是否退款”；回答 B 直接承诺已退款，但没有调用任何工具。偏好数据应表达 A 优于 B，训练目标会同时提高 A 相对于 B 的概率，而不是只让模型模仿一条固定答案。

若 chosen 与 rejected 的长度和风格差异太大，模型可能学到“选更长的答案”而不是学习真正偏好。数据构造应尽量让两条回答在任务信息量上可比较，并由标注指南说明具体优劣原因。

DPO 省去了显式 Reward Model 和在线 PPO 流程，但偏好数据质量、参考策略和 beta 等超参数仍然重要。
