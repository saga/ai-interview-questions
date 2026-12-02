# KV Cache

自回归语言模型每次只生成一个新 Token，但计算新 Token 的注意力时，需要读取之前所有 Token 的 Key 和 Value。如果每次都重新计算整个前缀，生成越长，重复工作越多。KV Cache 保存已经算过的 K/V，让下一步只处理新 Token。

## 它缓存的是什么

Transformer 每层注意力都会把隐藏表示投影成 Query、Key 和 Value。当前 Token 的 Query 会与历史 Key 做匹配，再用得到的权重汇总历史 Value。历史 Token 的 K/V 在后续生成步骤中不会改变，所以可以缓存。

假设每层有 H_kv 个 KV 头、每头维度 d、序列长度 S、每个元素占 b 字节，单条序列的 KV 显存近似为：

\[
M_{KV}=2\times L\times S\times H_{kv}\times d\times b
\]

2 表示 Key 和 Value，L 是层数。实际系统还要考虑 block 对齐、并发请求和缓存策略。

## 为什么长上下文会很贵

KV 占用随上下文长度和并发数近似线性增长。一个 32 层模型，8 个 KV 头，每头 128 维，BF16 两字节，单 Token KV 约为 2×32×8×128×2 = 131072 字节，也就是 128 KiB。若上下文长度 32K，单请求就接近 4 GiB，尚未计入其他开销。

GQA/MQA、KV 量化和分页分配都能降低或管理这部分成本，但各自有不同的质量、计算和实现权衡。

## KV Cache 不是所有缓存

它保存的是模型某次前向计算得到的注意力状态，不等于完整对话历史、Prompt Cache 或应用数据库。应用仍需维护会话消息、工具结果和权限状态。请求路由到另一台没有对应 KV 的实例时，缓存可能无法直接复用。

## 自测

1. 为什么自回归生成可以复用历史 Token 的 Key 和 Value？
2. KV Cache 大小为什么同时与层数、KV 头数、上下文长度和并发有关？
3. KV Cache 和应用层会话历史有什么区别？

## 参考资料

- [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180)
- [vLLM Architecture Overview](https://docs.vllm.ai/en/stable/design/arch_overview/)
- [GQA: Training Generalized Multi-Query Transformer Models](https://arxiv.org/abs/2305.13245)
