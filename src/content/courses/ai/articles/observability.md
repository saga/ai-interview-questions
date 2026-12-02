# LLM 生产可观测性

传统服务监控通常记录请求数、延迟和错误率。LLM 应用还需要知道模型看到了什么上下文、检索到哪些证据、调用了哪些工具，以及最终是否完成了任务。只记录最终输入输出，无法还原多步 Agent 的真实执行过程。

## Trace 要覆盖完整链路

一次请求可能经过路由、检索、重排、模型调用、工具调用和结果汇总。Trace 应能关联这些步骤，并记录 Prompt 版本、模型版本、检索文档 ID、工具参数、耗时和错误。

对敏感内容要做脱敏、访问控制和保留期限管理。完整链路并不意味着无限存储所有用户原文。

## 技术指标和质量指标

技术指标包括 Token 用量、TTFT、TPOT、错误率、队列时间和缓存命中；质量指标包括检索覆盖、引用准确、结构化输出有效率、任务成功和人工推翻率。

需要定期抽样人工审查或使用经过校准的 Judge 自动评估。纯技术指标不能说明答案是否正确。

## 从日志形成改进闭环

失败 trace 应能关联到版本、工具和上下文，再进入回归集。若某个 Prompt 版本导致工具参数错误率上升，可以回滚并复现，而不是只在用户投诉后临时修补。

## 自测

1. 为什么 LLM trace 必须覆盖检索和工具调用步骤？
2. 技术指标与质量指标分别能回答什么问题？
3. 如何把生产失败样本变成可重复的回归测试？

## 参考资料

- [OpenTelemetry GenAI Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
- [LangSmith Observability](https://docs.smith.langchain.com/)
- [vLLM Metrics](https://docs.vllm.ai/en/latest/design/metrics/)
