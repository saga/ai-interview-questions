# 多智能体辩证对抗辩论

让两个 Agent 分别支持和反对一个结论，再由第三个 Agent 汇总，看起来能减少单一模型的偏差。但辩论本身不是事实核查：双方可能共享同样的错误前提，评审 Agent 也可能被语言流畅度影响。

## 辩论要有证据任务

可以让正方提出主张和证据，反方寻找反例、遗漏条件和替代解释，评审者逐项检查证据是否支持主张。输出应保留争议点和未解决问题，而不是强行选出“获胜方”。

## 多轮辩论的边际收益

第一轮可能暴露明显缺陷；后续轮次若只是重复立场，会增加 Token 成本却没有新信息。可要求每轮必须新增证据、指出具体逻辑问题或更新结论，否则终止。

## 防止表演式辩论

模型可能为了扮演反方而提出没有依据的反对意见，也可能为了赢得辩论而夸大证据。对关键事实，应回到原始数据、文档或独立工具验证，而不是根据谁说得更有说服力来决定。

## 自测

1. 多 Agent 辩论为什么不能代替事实核查？
2. 怎样设计辩论角色和输出合同以避免空泛争论？
3. 什么情况下应该终止后续辩论轮次？

## 参考资料

- [Improving Factuality and Reasoning in Language Models through Multiagent Debate](https://arxiv.org/abs/2305.14325)
- [Society of Mind](https://arxiv.org/abs/2305.19118)
- [Self-Consistency Improves Chain of Thought Reasoning](https://arxiv.org/abs/2203.11171)
