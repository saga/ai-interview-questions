# Agent RL：Critic、PPO 与执行轨迹

普通语言模型训练常用固定文本目标；Agent 强化学习（Agent RL）则让模型在环境中执行一连串动作，根据最终任务结果或过程反馈更新策略。一个轨迹可能包括思考、工具调用、工具结果和最终答案，因此奖励与信用分配比单轮文本生成更复杂。

## 轨迹是什么

一条轨迹记录从初始状态到最终状态的过程：模型提出动作，环境返回观察，模型再次决策。对 Coding Agent 来说，轨迹可能包含读取文件、修改代码、运行测试、查看报错和再次修改。

奖励可以来自最终测试结果、环境状态变化、人工评分或过程检查。只给最终奖励会很稀疏，模型很难判断哪一步真正带来了成功。

## Critic 的作用

Actor 负责选择动作，Critic 估计某个状态或状态—动作组合未来能获得多少回报。PPO 使用优势函数衡量某次动作比 Critic 预期好多少，再限制策略更新幅度，避免一次更新让行为发生过大变化。

Agent 的状态空间可能包含长上下文和工具状态；Critic 若只能看到被截断的轨迹，就可能低估早期动作的影响。状态摘要应保留关键依赖和工具结果。

## 训练和推理的一致性

训练时使用的工具、权限、状态表示和上下文压缩方式，若与部署时差异很大，策略可能在真实环境中失效。要尽量保持训练和推理的执行合同一致，并测试未见环境。

## 自测

1. Agent 轨迹与普通单轮文本样本有什么不同？
2. Critic 在 PPO 中评估什么，Actor 又负责什么？
3. 为什么 Agent RL 要关注训练和推理环境的一致性？

## 参考资料

- [Proximal Policy Optimization Algorithms](https://arxiv.org/abs/1707.06347)
- [DeepSeekMath: Group Relative Policy Optimization](https://arxiv.org/abs/2402.03300)
- [WebArena: A Realistic Web Environment for Building Autonomous Agents](https://arxiv.org/abs/2307.13854)
