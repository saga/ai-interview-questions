# Agent Trace 与可观测性

普通 API 的一次调用通常对应一个请求和一个响应。Agent 任务却可能先调用模型，再查询数据库、浏览网页、运行代码，然后把结果送回模型继续判断。只看最后一条回答，几乎无法定位时间花在哪里、哪一步失败，或者为什么费用突然变高。

## 把一次任务展开成 Trace

建议以一次用户任务作为 Trace 根节点。模型请求、工具调用、检索、状态写入和人工审批分别作为子 Span，并保留父子关系。这样可以从一个用户请求一路追到具体 Provider、工具和数据库调用。

每个 Span 记录开始结束时间、操作类型、模型或工具标识、版本、Token 用量、重试次数和结果状态。错误要带有可分类的原因，例如权限拒绝、参数校验失败、上游超时或业务规则不通过，而不是统一写成 Agent failed。

## 指标、日志和 Trace 分工不同

指标用于看总体趋势和告警，例如每个任务平均耗时、P95 延迟、工具失败率、Token 消耗和任务成功率。日志保留某个事件的细节。Trace 则把这些事件组织成一次任务的因果路径。三者配合，才能从“今天失败率升高”定位到“某个工具升级后参数不兼容”。

OpenTelemetry 正在为生成式 AI 调用定义语义约定，包括模型调用 Span 和 Token 指标。采用标准字段有助于跨 Provider 和观测平台关联数据，但要检查约定的稳定性状态，避免把实验字段当成长期契约。

## 可观测性不能以泄露数据为代价

完整记录 Prompt 和工具结果确实方便调试，却可能把客户数据、密钥和内部文档写进日志。更好的做法是默认记录结构化元数据，对敏感字段脱敏或只保存受控摘要，并设置访问权限、保留期限和抽样策略。

例如，某 Agent 的平均耗时没有变化，但 P95 突然增加。Trace 显示只有网页读取工具在某些页面上反复等待，模型调用本身没有变慢。这个问题应该由浏览器等待策略修复，而不是升级模型。

## 自测

1. 一次 Agent 任务为什么需要根 Trace 和多个子 Span？
2. 指标、日志和 Trace 分别适合回答什么问题？
3. 为什么不应该默认把所有 Prompt 和工具结果原文写入日志？

## 参考资料

- [OpenTelemetry：GenAI client inference conventions](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/client-inference.md)
- [OpenTelemetry：Semantic conventions](https://opentelemetry.io/docs/specs/semconv/)
- [Inspect AI：Evaluation logs](https://inspect.aisi.org.uk/log-viewer.html)
