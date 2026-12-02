# RLHF：用人类偏好优化模型回答

SFT 让模型模仿高质量示例，但很多开放式任务没有唯一标准答案：回答可以简洁或详细、正式或口语化。RLHF（Reinforcement Learning from Human Feedback）用人类偏好数据训练奖励模型，再让语言模型倾向于生成更受偏好的回答。

## 三个阶段

典型流程包含：

1. 用高质量示例对预训练模型做 SFT，得到初始策略。
2. 给同一提示生成多个回答，收集人类偏好排序或成对选择，训练 Reward Model。
3. 用强化学习方法（经典路线为 PPO）更新语言模型，使其获得更高奖励，同时通过 KL 约束避免偏离参考模型太远。

奖励模型不是事实数据库。它学习的是标注者偏好，可能偏好更长、更有说服力或更礼貌的答案，即使答案并不正确。

## KL 约束为什么重要

若只最大化奖励，策略可能找到奖励模型的漏洞，生成看似符合偏好的内容。KL 惩罚限制新策略与参考模型之间的分布差异，帮助保持已有语言能力和行为边界。但 KL 系数太强会限制学习，太弱则可能发生 Reward Hacking。

## 反馈质量决定上限

标注指南不一致、偏好样本覆盖不足、标注者群体偏差都会进入奖励模型。还应保留独立的人类评审集，检验优化是否真正改善目标行为，而不只是提高奖励模型分数。

## 自测

1. RLHF 中 Reward Model 是如何训练出来的？
2. 为什么只最大化奖励模型分数可能导致 Reward Hacking？
3. KL 约束在策略优化中起什么作用？

## 参考资料

- [Training Language Models to Follow Instructions with Human Feedback](https://arxiv.org/abs/2203.02155)
- [Proximal Policy Optimization Algorithms](https://arxiv.org/abs/1707.06347)
- [Learning to Summarize from Human Feedback](https://arxiv.org/abs/2009.01325)
