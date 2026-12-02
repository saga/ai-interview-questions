# LLM 应用可靠性

LLM 输出具有非确定性，外部模型 API 也可能超时、限流或返回异常。因此，可靠性设计不仅要处理基础设施故障，还要处理质量回退、工具误用和上下文异常。

## 超时与重试预算

每次调用都应有连接超时、总超时和重试上限。重试可能放大上游故障，也可能重复执行有副作用的操作。对写操作，应使用幂等键或先查询结果再决定是否重试。

## 降级链路要提前定义

可切换备用引擎、缩短上下文、使用更小模型、关闭非关键步骤或返回静态兜底信息。降级后要明确告知质量变化，不能把低质量结果伪装成正常完成。

## 熔断与过载保护

当上游持续失败时，熔断器可暂时停止调用，避免资源耗尽。请求队列要有上限，超载时应拒绝或排队，而不是让所有请求无限等待。还要避免多个重试层叠加，导致请求风暴。

## 质量可靠性

除了错误率，还要监控结构化输出有效率、检索证据覆盖、工具调用成功率、拒答率和人工推翻率。模型升级后应有质量回归门禁，而不仅是 API 健康检查。

## 自测

1. 为什么重试可能放大 LLM 上游故障？
2. 有副作用的工具调用怎样确保重试幂等？
3. 降级链路除基础设施外还应关注哪些质量信号？

## 参考资料

- [Google SRE: Handling Overload](https://sre.google/sre-book/handling-overload/)
- [AWS Builders' Library: Timeouts, retries, and backoff](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- [vLLM Production Metrics](https://docs.vllm.ai/en/latest/design/metrics/)
