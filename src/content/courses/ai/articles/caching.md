# Prefix Cache 与请求复用

Agent 经常在每轮请求中重复发送相同的系统提示、工具定义和对话前缀。模型每次 Prefill 都要重新计算这些 Token。Prefix Cache 可以复用之前算出的 KV 状态，减少重复 Prefill。

## 命中不是语义相似

前缀缓存通常按 Token 前缀或 KV Block 哈希匹配，而不是判断两段文字“意思差不多”。只要前缀中间出现一个不同 Token，后续连续前缀就可能无法复用。

因此，稳定内容应放在 Prompt 前面，动态字段尽量放在后面。工具定义、固定系统指令和 few-shot 示例如果经常变化，会降低缓存命中率。

## 缓存命中也有成本

KV Block 占用 GPU 显存。热门前缀如果长期驻留，能提升复用；但缓存保留过多，也会挤压活动请求的空间。必须关注命中率、缓存驻留时间、驱逐频率、KV 使用率和抢占。

请求被路由到没有对应 KV 状态的实例时，缓存也可能无法复用。分布式服务需要考虑路由亲和性和缓存共享机制。

## 命中率不是最终目标

高命中率不一定意味着省下很多时间。短前缀可能很容易命中，却只省下少量 Prefill。应统计命中 Token 数和真实节省时间，而不只是命中请求比例。

## 自测

1. 为什么 Prefix Cache 通常要求 Token 前缀一致，而不是语义相似？
2. Prompt 中动态内容放在前面会怎样影响缓存？
3. 为什么高命中率不一定等于显著降低 TTFT？

## 参考资料

- [vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/)
- [SGLang](https://arxiv.org/abs/2312.07104)
- [PagedAttention](https://arxiv.org/abs/2309.06180)
