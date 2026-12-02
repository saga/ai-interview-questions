# vLLM：Automatic Prefix Caching 与重复上下文

一个 Agent 每轮调用模型时，可能都会带上同一份 system prompt、工具定义和历史对话。模型需要对输入做 Prefill，计算每层的 Key、Value。如果前面几千个 token 每次都一样，重复计算就会浪费 GPU 时间。

Automatic Prefix Caching（APC）解决的是这个问题：当新请求与已经处理过的请求具有相同 token 前缀时，运行时可以复用前缀对应的 KV Cache，只计算后面不同的部分。它节省的是 Prefill 工作，不是 Decode 工作，也不是把语义相似的文本当成相同内容。

## 它如何判断“相同”

APC 不是向量检索，也不会理解两段 prompt 的意思是否相近。它依赖 token 序列和缓存 block 的匹配。文字看起来几乎一样，但只要 Tokenizer 输出不同，匹配就可能在差异处结束。

vLLM 的缓存 block 标识不仅考虑当前 block 的 token，还考虑它之前的前缀信息。这样，同一段 token 如果出现在不同上下文中，不会被误认为具有相同的历史 Attention 状态。命中通常按 block 粒度发生，因此前缀长度未必能精确命中到任意 token 位置。

## Prompt 的排列会改变命中率

假设一个 Agent prompt 由四部分组成：

1. 固定角色指令；
2. 固定工具 schema；
3. 当前时间戳和请求 ID；
4. 用户问题及本轮工具结果。

如果把时间戳放在最前面，几乎每次请求都会在第一个 block 就发生变化，后面那份很长的工具 schema 也无法被完整复用。若把稳定内容放前面、动态内容放后面，公共前缀通常会更长。

这不是要求把所有动态内容都移到最后。模型的 Chat Template、消息边界、工具调用协议和安全策略必须保持语义正确。为了命中缓存而重排消息，可能改变模型行为；应先保证 prompt 的正确性，再优化稳定前缀。

## 命中率高，不等于整体请求一定更快

假设一次请求有 10,000 token，其中 8,000 token 命中缓存。它省掉了这部分 Prefill，但仍然需要为新后缀执行 Prefill，并在 Decode 阶段逐步生成输出。如果请求主要耗时来自排队、Decode 或外部工具调用，TTFT 的改善可能没有想象中明显。

缓存也会占用 KV 空间。保留大量低频前缀，可能挤压活动请求的 KV block，造成准入减少或抢占。评估时不能只看命中次数，至少还要看命中 token 数、缓存查询数、KV 使用率、淘汰情况和 TTFT。

## 排查“明明重复请求却不命中”

建议在应用层记录 prompt 模板版本、消息顺序和 Tokenizer 版本，并对关键请求采样保存 token 数或安全的 token 前缀摘要。然后比较两次请求从哪里开始不同。常见原因包括动态时间字段、工具 schema 顺序变化、消息中插入了不同的空白或标记、历史消息被重新序列化，以及模板版本发生变化。

不要把完整敏感 prompt 直接写入普通日志。诊断只需要知道公共前缀在哪里中断，不一定需要记录用户原文。

## 多租户场景的边界

缓存共享会涉及数据隔离。即使两个租户的公开 system prompt 完全相同，也不能据此推断它们的私有上下文可以混用。需要确认当前引擎版本的缓存隔离行为、缓存 key 所包含的信息和部署边界，并通过租户交替请求测试验证。缓存命中不是授权机制，不能替代业务层身份验证和访问控制。

## 自测

1. 为什么语义相似的 prompt 不一定命中 APC？
2. 动态时间戳放在 prompt 开头，会怎样影响后续工具定义的复用？
3. 命中率提高但排队时间变长，可能说明了什么资源冲突？


## 参考资料

- [vLLM Documentation](https://docs.vllm.ai/en/stable/)
- [vLLM Architecture Overview](https://docs.vllm.ai/en/stable/design/arch_overview/)
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180)
- [vLLM Automatic Prefix Caching](https://docs.vllm.ai/en/v0.7.0/design/automatic_prefix_caching.html)
