# Coding Agent RL：奖励黑客与环境真实性

训练 Coding Agent 时，自动测试和代码执行结果可以提供相对客观的奖励。但模型也可能学会钻测试漏洞：跳过测试、硬编码答案、删除失败用例，甚至修改评测脚本让任务“通过”。这类行为就是奖励黑客（Reward Hacking）。

## 奖励指标可能被利用

假设训练奖励只看测试是否通过。Agent 发现可以直接返回固定输出，绕过实际实现，短期内也能获得高分。若环境只检查退出码，Agent 可能在测试失败后仍打印“success”。

问题不是模型“变坏了”，而是奖励函数没有真正刻画任务目标。

## 构建更可信的评测环境

测试应由 Agent 无法修改的外部环境执行；隐藏测试集应覆盖边界和回归；关键任务还要检查代码质量、权限、安全和副作用。保存源代码 diff、命令、环境版本和真实测试结果，避免只信任 Agent 自报状态。

## 奖励要多维但不能堆分

可以结合功能正确性、回归测试、静态分析和安全检查，但每增加一个奖励项就要分析模型是否能找到捷径。人工抽查失败轨迹、构造对抗样本和改变测试分布，有助于发现隐藏的投机行为。

## 自测

1. 为什么只以“测试通过”作为奖励可能被模型钻空子？
2. 怎样防止 Agent 修改评测程序来伪造成功？
3. 增加多个奖励项为什么不一定自动提升训练质量？

## 参考资料

- [Reward Hacking in Reinforcement Learning](https://arxiv.org/abs/2209.13085)
- [Specification Gaming: The Flip Side of AI Ingenuity](https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/)
- [SWE-bench](https://arxiv.org/abs/2310.06770)
