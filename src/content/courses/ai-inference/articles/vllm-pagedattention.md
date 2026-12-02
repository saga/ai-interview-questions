# vLLM：PagedAttention 与 KV Cache 管理

模型权重加载成功，只能说明模型参数放进了显存。真正开始服务后，每个请求还会不断产生一份运行时状态：KV Cache。它往往决定了同一张 GPU 能同时服务多少个长对话。

## 先弄清楚 KV Cache 为什么会长大

Transformer 在生成第 100 个 token 时，需要关注此前已经生成或输入的 token。若每一步都重新计算历史 token 的 Key、Value，计算会重复，因此推理引擎会把每层 Attention 的 K、V 保存下来，后续步骤直接读取。

一条请求的 KV 大小可以先用这个公式估算：

`KV bytes ≈ 2 × layers × sequence tokens × KV heads × head dimension × bytes per element`

前面的 2 分别代表 Key 和 Value。以 32 层、8 个 KV heads、head dimension 为 128、BF16（每元素 2 字节）为例，每个 token 约占：

`2 × 32 × 8 × 128 × 2 = 131,072 bytes = 128 KiB`

8,192 个 token 约需 1 GiB。这里算的是单请求、单份完整 KV 的理论量；实际每卡占用还取决于 KV heads 是否按 Tensor Parallel 切分、模型是否使用 MLA/滑动窗口等结构、对齐和运行时实现。它不是显存规划的最终答案，但足以说明：上下文长度和并发数会直接吃掉可用显存。

## 连续分配为什么不适合请求长度未知的服务

假设服务同时接收三个请求：A 最终生成 200 token，B 生成 2,000 token，C 生成 500 token。请求刚进入时，引擎并不知道它们会在什么时候结束。

如果给每条请求一次性预留最大长度，短请求会占着大量没用到的空间；如果先分配一小段，后续扩容就要搬动或重新安排数据。请求结束时间不同，还会留下大小不一的空洞。此时显存总空闲量看起来不少，却可能难以满足某个大块连续分配。

## PagedAttention 怎样改变分配方式

PagedAttention 把每条请求的逻辑 token 序列切成固定大小的 KV block。逻辑上，请求看到的是连续的 token 序列；物理上，这些 block 可以放在显存池中任意可用的位置。引擎通过 block table 把逻辑 block 映射到物理 block，Attention Kernel 按映射读取 K/V。

例如 block size 为 16，当前请求已经处理 70 个 token，需要 5 个 block：前 4 个装满，最后一个只使用 6 个位置。请求继续生成时，只需再申请 block，不需要为整条序列寻找连续显存。请求结束后，未被引用的 block 可以回到池中。

分页并没有减少 Attention 本身需要保存的数据，也没有让长上下文免费。它主要解决的是分配粒度、动态增长和显存碎片问题。最后一个 block 仍可能有未使用的位置；block 越大，管理开销可能越低，但尾部浪费和缓存匹配粒度也会变化。

## Prefix Sharing 与 block 生命周期

当两个请求有完全相同的 token 前缀时，对应的 KV block 可以共享。vLLM 的 Automatic Prefix Caching 会根据 block 内容及其前缀信息识别可复用的块。后续请求命中后，不必重新计算这些 token 的 Prefill。

共享意味着一个 block 可能同时被多个请求引用。请求 A 结束时，不能直接释放它仍被请求 B 使用的 block。运行时需要维护引用关系；当请求继续生成、需要写入共享块时，也必须避免覆盖其他请求正在使用的数据，必要时为新写入部分分配独立 block。

## 排障时看什么

如果并发一升高就出现延迟陡增，不要只看 `nvidia-smi` 的总空闲显存。应同时观察 KV block 使用率、运行中和等待中的请求、抢占次数、输入长度分布，以及请求是否频繁因 KV 空间不足而被重新计算。

一个有用的判断是：短请求稳定、长上下文请求明显变慢，同时 KV 使用率接近上限，通常先检查 KV 容量和准入策略；如果 KV 很空但 GPU 仍然繁忙，则应转向计算、带宽或通信瓶颈。

## 自测

1. 为什么 8,192 token 的请求可能比 2,048 token 的请求占用约 4 倍 KV 空间？
2. block table 解决了什么问题？它为什么不等于压缩 KV 数据？
3. 两个请求共享前缀时，为什么一个请求结束不能直接释放所有共享 block？


## 参考资料

- [vLLM Documentation](https://docs.vllm.ai/en/stable/)
- [vLLM Architecture Overview](https://docs.vllm.ai/en/stable/design/arch_overview/)
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180)
- [vLLM Cache Configuration](https://docs.vllm.ai/en/latest/api/vllm/config/)
