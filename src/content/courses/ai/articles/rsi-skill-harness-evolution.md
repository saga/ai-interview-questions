# Skill、子 Agent 与 Harness 演化

Harness 包含 Agent 外围的 Prompt、工具定义、工作流、记忆、执行策略和子 Agent 结构。Harness-level RSI 通过调整这些部分改善任务能力。与直接修改模型权重相比，这类更新往往更容易观察和回滚，但也容易出现 Skill 膨胀、过拟合或未经验证的热更新。

## 从成功轨迹提炼 Skill

一条成功轨迹可能包含可复用步骤，但不能把所有操作原样复制成 Skill。需要提炼适用条件、输入、输出、工具依赖和失败处理，并用不同任务验证是否真的迁移。

## Skill 与模型权重是不同更新对象

Skill 改变模型可用的过程性知识和执行路径；LoRA 或全量微调改变模型参数。两者可以联合演化，但要单独评估贡献，避免无法判断收益来自哪里。

## 发布与回滚

候选 Skill 应先在隔离环境运行固定回归集，检查任务成功率、Token 成本、权限和副作用。版本发布后保留上一稳定版本；若新 Skill 引发重复工具调用或错误写入，可以立即回滚。

渐进式披露和模块化设计能减少主上下文负担：只在相关任务出现时加载特定 Skill，而不是把所有技能说明一次性塞进 Prompt。

## 自测

1. 为什么成功轨迹不能直接原样变成通用 Skill？
2. Skill 更新和模型权重更新分别改变什么？
3. 为什么 Skill 发布需要回归测试和回滚机制？

## 参考资料

- [Voyager](https://arxiv.org/abs/2305.16291)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [Model Context Protocol](https://modelcontextprotocol.io/specification)
