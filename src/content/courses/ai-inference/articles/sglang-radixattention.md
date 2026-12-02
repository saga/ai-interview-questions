# SGLang：RadixAttention 与 Radix Cache

多轮对话和 Agent 工作流中，模型经常反复看到相同的上下文：system prompt、工具定义、固定 few-shot 示例，以及已经发生的对话历史。每轮都从头 Prefill，会重复计算大量相同 token。SGLang 的 RadixAttention / Radix Cache 就是围绕公共前缀复用 KV Cache 的一套设计。

## 为什么使用 Radix Tree

普通 KV 缓存如果把每条完整 prompt 当成一个独立条目，很难高效表达“很多请求只共享前半段”。Radix Tree（基数树）把相同前缀合并为共享路径，只有出现差异时才分叉。树边可以压缩表示一段 token 序列，因此不仅能表达公共前缀，也能减少逐 token 节点的管理开销。

假设三条请求都以相同的 2,000 token system prompt 和工具定义开头，之后分别进入“搜索”“数据库查询”和“代码执行”分支。三条请求可以共享前面的 KV 状态，分支后各自保存不同的 KV。新请求到来时，运行时沿树查找最长匹配前缀，命中的部分无需重新 Prefill。

## 命中的是 token 与上下文，不是语义

Radix Cache 不会判断“这两句话意思差不多”。它匹配的是实际 token 前缀及其上下文。即使两段文本语义一致，只要 Tokenizer 产生的 token 不同，或者前面的消息顺序、模板标记不同，命中就会在差异处停止。

这也解释了为什么 Agent 应用的 prompt 组织方式很重要。稳定的系统指令和工具 schema 放在前面，动态时间戳、请求 ID、用户输入和本轮工具结果放后面，通常更有利于公共前缀复用。但不能为了命中缓存而破坏消息顺序或模型协议。

## 共享 KV 的生命周期

多个请求共享树路径，缓存管理就必须知道哪些节点仍被请求或会话引用。某条请求结束，不代表共享路径已经无人使用。显存压力出现时，缓存还要决定先淘汰哪些节点。淘汰策略会影响下一次命中，也会影响可用于新请求的 KV 空间。

命中率不是唯一目标。一个超长但低频的前缀可能长期占用显存；一个较短但频繁复用的前缀，累计节省的 Prefill 可能更大。应同时看命中 token 数、缓存占用、淘汰、请求排队和 TTFT。

对于长期 Agent 会话，SGLang 还提供 Session-Aware Radix Cache 能力：应用可在请求中传入 session_id，让缓存驱逐策略优先保留活动会话引用的 KV。它只是缓存引用和驱逐优先级，不会替应用保存或补全对话历史；每次请求仍需传入正确上下文，结束会话时也应关闭 session 引用。

## 缓存感知调度的公平性

调度器如果优先处理缓存命中很长的请求，可以减少重复 Prefill，但没有命中缓存的请求可能一直排队。生产环境需要在命中收益、公平性和请求延迟之间做权衡。缓存感知策略不是免费的优化开关，应在真实请求分布下验证。

## 自测

1. Radix Tree 如何表示三条请求的公共前缀和不同后缀？
2. 为什么 Radix Cache 命中不是语义相似度检索？
3. Session-Aware 缓存为什么不等于服务端自动保存聊天历史？


## 用请求样本验证公共前缀

可以从 Agent 的真实流量中抽取脱敏样本，只保留消息结构和 token 长度统计。比较连续两轮请求的 token 前缀，记录公共前缀长度、缓存命中 token 数和后缀长度。如果 prompt 里每轮都把整个历史重新序列化，哪怕只改变一个较早位置的消息标记，也会让后续路径无法继续共享。先确认模板稳定，再讨论缓存驱逐策略，排查会更有效。

## 参考资料

- [SGLang Documentation](https://docs.sglang.ai/)
- [SGLang: Efficient Execution of Structured Language Model Programs](https://arxiv.org/abs/2312.07104)
- [PD Disaggregation](https://github.com/sgl-project/sglang/blob/main/docs/docs/advanced_features/pd_disaggregation.mdx)
- [SGLang Session-Aware Radix Cache](https://github.com/sgl-project/sglang/blob/main/docs/docs/advanced_features/session_radix_cache.mdx)
