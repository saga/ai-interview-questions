# Agent 技能与自演进

Agent Skill 是可复用的任务知识和操作流程，可以包含说明、脚本、模板、参考资料和工具约定。它让模型不必每次从零推断如何完成某类工作，也能让团队把成功经验沉淀为可维护资产。

## Skill 应该是一个可验证的接口

一个好的 Skill 至少应说明适用场景、前置条件、输入输出、允许调用的工具、失败处理和完成标准。若 Skill 只是长篇提示词，难以判断它是否执行成功，也难以安全复用。

可以把 Skill 看成带有行为合同的工作包：输入是任务上下文，输出是结构化结果，执行过程受宿主策略约束。

## 自演进不是让 Agent 随意修改自己

Agent 可以提出 Skill 改进建议，例如补充错误处理或更新工具参数；但修改后的 Skill 应进入版本管理和回归测试。生成 Skill、审核 Skill、发布 Skill 和执行 Skill 应分开，避免模型在一次任务中自行更改权限规则再执行。

## 跨模型迁移

Skill 应尽量依赖稳定的输入输出约定，而不是某个模型的隐含提示习惯。切换模型后要测试工具选择、格式遵循和失败处理，不应假设相同文本指令就有相同行为。

## 自测

1. 为什么 Skill 需要明确输入、输出和完成标准？
2. Skill 自演进为什么要与正式发布和执行隔离？
3. 跨模型复用 Skill 时应做哪些回归测试？

## 参考资料

- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
- [Model Context Protocol](https://modelcontextprotocol.io/specification)
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)

## Skill 的最小交付合同

假设 Skill 用于生成数据库迁移计划。它应明确适用条件、输入 schema、需要读取的文件、禁止直接执行 DDL、输出格式、风险检查和完成标准。只写“你是数据库专家，请安全地生成迁移”不足以形成可复用能力。

Skill 可以携带模板或脚本，但脚本执行权限由宿主授予，不能由 Skill 自行声明。升级 Skill 时，应检查输入字段、工具版本和副作用是否变化，并用不同数据库、不同规模和失败场景回归。

Skill 被使用多次后，还要观察是否出现重复步骤、过时参数或只适用于单个项目的假设。若一条规则只在一个仓库成立，就应把适用范围写清楚，不要把局部经验推广成通用技能。
