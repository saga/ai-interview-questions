# Agent 调试与技能漂移

传统程序通常有稳定输入、确定执行路径和可复现错误。Agent 的行为受模型版本、上下文、工具结果和采样影响，同一个任务可能走不同路径。调试时要记录的不只是最终回答，而是整条执行轨迹。

## 轨迹应包含什么

一条可诊断的 trace 应记录任务目标、模型版本、提示模板、上下文摘要、工具选择、工具参数、工具结果、耗时、重试和状态变化。敏感数据应脱敏，不能为了调试无限保留用户原文。

## 把失败分类

常见失败包括规划错误、工具选择错误、参数错误、权限拒绝、工具本身失败、状态丢失、上下文遗漏和过早终止。若只看最终回答，无法区分模型推理问题和基础设施问题。

## Skill Drift

某项 Skill 原本在测试集中表现稳定，模型升级、工具 Schema 变化或上下文结构变化后，行为可能逐渐偏离。应有固定回归集，并监控成功率、重试率、人工接管率、Token 消耗和副作用。

## 一个实用排查顺序

先确定失败发生在哪一步，再检查当时的上下文与工具结果；随后复现最小轨迹，确认是否由模型版本、提示模板或工具版本引入。修复后要把失败样本加入回归集。

## 自测

1. 为什么 Agent 调试需要完整执行轨迹？
2. 如何区分规划错误、工具错误和状态持久化错误？
3. Skill Drift 可能由哪些上游变化引起？

## 参考资料

- [OpenTelemetry: GenAI Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
- [LangSmith: Observability](https://docs.smith.langchain.com/)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
