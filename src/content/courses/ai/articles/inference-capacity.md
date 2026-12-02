# 并发容量规划

部署大模型服务时，显存不只是存模型权重。每个活动请求还需要自己的 KV Cache，输入越长、并发越高，KV 占用就越大。容量规划应从真实请求分布和延迟目标推算，而不是只看模型能否加载。

## 把显存拆成几部分

粗略看，GPU 显存需要容纳模型权重、KV Cache、运行时工作区和其他开销。若权重已经占用大部分显存，即使模型能启动，也可能没有足够空间同时服务多个长上下文请求。

KV Cache 可以按模型层数、KV 头数、头维度、数据类型和序列长度估算。总量再乘以并发活动序列数，并考虑分页 block 的对齐与缓存策略。

## 以 SLO 反推并发

假设服务要同时支持 64 个请求，每个请求平均 8K Token，但 P95 可能达到 32K。只用平均长度规划，会低估尾部显存压力。要根据长度分布、输出长度、前缀复用和准入策略做容量模型。

可通过限制最大上下文、最大并发、请求队列和缓存预算，控制超长请求对整体服务的影响。拒绝请求有时比让所有请求一起超时更可靠。

## 自测

1. 推理服务的显存除了权重还要留给哪些对象？
2. 为什么只按平均上下文长度规划会低估容量？
3. 当 KV Cache 接近上限时，哪些准入或限流策略值得验证？

## 参考资料

- [PagedAttention](https://arxiv.org/abs/2309.06180)
- [vLLM Metrics](https://docs.vllm.ai/en/latest/design/metrics/)
- [SGLang Production Metrics](https://github.com/sgl-project/sglang/blob/main/docs/docs/references/production_metrics.mdx)
