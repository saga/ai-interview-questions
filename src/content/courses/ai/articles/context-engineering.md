# 上下文工程

Prompt Engineering 常关注怎样写一段有效指令；Context Engineering 关注的是模型这一轮究竟看到了什么，以及这些信息以什么顺序、结构和预算进入上下文。对长任务和 Agent 来说，后者往往更重要。

## 上下文不只是 Prompt

一轮请求可能包含系统规则、用户目标、历史消息、检索证据、工具结果、工作状态和输出 Schema。每部分都有不同可信等级和时效性。把所有内容拼成一段文本，会让重要信息和不可信数据混在一起。

## 选择、压缩与组织

先判断哪些信息与当前决策有关；过长历史可以摘要，但摘要需要保留来源和未解决事项；文档证据要保留引用位置；工具结果应保留结构化字段。上下文预算要为模型推理、工具调用和输出留出空间。

## 长上下文不等于更好上下文

模型可能难以利用位于中间的大量信息。冗长 Prompt 会增加 Prefill 成本，也可能让关键约束被淹没。应测试证据放在开头、中间和末尾的效果，避免只按窗口上限设计。

## 自测

1. Context Engineering 比单纯 Prompt Engineering 多关注哪些内容？
2. 为什么摘要需要保留证据来源和未解决事项？
3. 如何判断一段历史应保留、压缩还是从上下文中移除？

## 参考资料

- [Anthropic: Effective Context Engineering for AI Agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Lost in the Middle](https://arxiv.org/abs/2307.03172)
- [MemGPT](https://arxiv.org/abs/2310.08560)
