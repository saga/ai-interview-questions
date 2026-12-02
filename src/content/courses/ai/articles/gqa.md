# GQA / MQA / MHA

大模型推理时，KV Cache 占用会随着注意力头数增长。MHA、MQA 和 GQA 的区别，核心就在于 Query Head 与 Key/Value Head 的对应关系。减少 KV 头数可以显著降低缓存大小，但不是没有代价。

## 三种注意力布局

MHA 为每个 Query Head 分配独立的 Key 和 Value Head。若有 32 个注意力头，就有 32 组 KV。

MQA 让所有 Query Head 共享一组 Key/Value。KV Cache 大幅缩小，但不同 Query Head 共享同一份历史表示，表达能力可能受到影响。

GQA 位于两者之间：多个 Query Head 组成一组，共享一个 KV Head。例如 32 个 Query Head 分成 8 组，KV Head 数就是 8。这样可以在缓存大小和模型质量之间做折中。

## 对 KV 显存的影响

KV Cache 与 KV Head 数近似成正比。将 KV Head 从 32 降到 8，理论缓存规模可以降至四分之一；这对长上下文和高并发推理很有吸引力。

但要注意模型训练和推理配置必须一致。若模型权重使用 GQA，服务引擎必须正确识别 Query 与 KV Head 的映射。不能简单把已有 MHA 权重的 KV 头删掉，就认为完成了 GQA 改造。

## 部署时关注什么

GQA 的收益取决于 GPU kernel 是否能有效复用 KV、并发是否受 KV 容量限制，以及模型质量对头共享的敏感程度。还要检查量化、Tensor Parallel 切分和 KV Cache 分配是否支持相应头数。

## 自测

1. MHA、MQA 和 GQA 在 KV Head 数量上有什么区别？
2. GQA 为什么可以降低 KV Cache 占用？
3. 为什么不能在推理时随意把 MHA 权重的 KV 头数减半？

## 参考资料

- [GQA: Training Generalized Multi-Query Transformer Models](https://arxiv.org/abs/2305.13245)
- [Fast Transformer Decoding: One Write-Head is All You Need](https://arxiv.org/abs/1911.02150)
- [vLLM Model Support](https://docs.vllm.ai/en/stable/models/supported_models.html)
