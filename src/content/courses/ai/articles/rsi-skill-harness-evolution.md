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

## 一次 Skill 更新需要经过什么检查

假设某个 Git 发布 Skill 原本只创建分支和提交 PR，现在准备增加自动合并步骤。它看似只是多了一步，但实际上改变了副作用边界：以前只修改代码草稿，现在可能把代码发布到主分支。

更新时要重新定义允许触发的条件、所需权限、失败回滚和审批状态，并使用没有写权限的测试账户验证拒绝路径。不能只运行一个成功用例就发布。

Skill 的版本还应绑定依赖工具版本、输入输出 Schema 和回归集。模型升级后，即使 Skill 文件没变，工具选择和参数生成也可能变化，所以仍需做兼容测试。
