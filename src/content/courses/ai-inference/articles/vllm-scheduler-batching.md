# vLLM：请求调度、Continuous Batching 与 Chunked Prefill

推理服务不是把一批 prompt 一次性送进 GPU 就结束了。每条请求都要经历输入处理和逐 token 生成，而且请求长度、到达时间、输出长度各不相同。调度器要持续决定：下一轮 GPU 应该处理哪些请求、处理多少 token，以及是否还有 KV 空间接收新请求。

## 静态 Batch 为什么会浪费

假设一个 batch 里有 8 条请求，其中 7 条只生成 30 个 token，另一条生成 1,000 个 token。静态 batch 往往要等较长请求结束，短请求已经完成却不能及时释放整个批次的位置。下一批请求也只能等待批次边界。

Continuous Batching 改变了这个节奏：调度器在每轮模型执行后检查请求状态。完成的请求退出，等待队列中的请求在资源允许时加入。批次因此不是一个固定成员集合，而是持续变化的运行集合。

它不意味着请求可以无限加入。每次准入仍受 token budget、最大并发、KV block 余量和调度策略约束。把并发上限调高，可能只是让更多请求排队争用 KV，而不是让 GPU 真正多做了有效工作。

## Prefill 与 Decode 是两种不同的负载

Prefill 处理输入 prompt，通常一次并行处理大量 token，计算密度较高；Decode 每轮为活动请求生成下一个 token，需要反复读取模型权重和历史 KV，通常更受内存带宽和批次大小影响。

这两种工作混在同一 GPU 上时会互相影响。一个很长的 Prefill 如果占用过多执行预算，已有请求的 Decode 可能要等，用户感受到的就是 token 间隔变长。反过来，如果调度器只照顾 Decode，长 prompt 的首 token 又可能迟迟不出来。

## Chunked Prefill 不是减少计算，而是切分执行

Chunked Prefill 把一个很长的输入拆成多个片段，每轮只处理其中一部分，让调度器有机会在片段之间安排 Decode。vLLM 当前 V1 的调度策略会优先安排待 Decode 请求，再利用剩余的 `max_num_batched_tokens` 预算安排 Prefill；放不下的 Prefill 可以拆成 chunk。

例如一条 prompt 有 12,000 token，而当前每轮可用 token budget 是 4,096。调度器不必一次塞入全部 12,000 token，可以分几轮完成 Prefill，并在轮次之间继续推进已有请求的 Decode。

chunk 太大，长 Prefill 仍可能挤压 Decode；chunk 太小，调度轮次和管理开销增加，Prefill 完成时间也可能拉长。不能只看吞吐或 GPU 利用率来选参数。

## 用指标判断该调哪里

至少同时看：

- TTFT：从请求进入服务到首 token 返回。排队、Tokenization、Prefill 和首 token 调度都会影响它。
- ITL：相邻流式输出之间的时间间隔。
- TPOT：按请求统计的平均输出 token 时间。它与 ITL 不是完全相同的统计口径。
- Queue time、运行中/等待请求数、KV 使用率、抢占次数和输入/输出长度分布。

例如，长 prompt 到来后短请求 TPOT P95 同时变差，说明 Prefill 与 Decode 争用值得调查；若 TTFT 变差而 TPOT 稳定，优先看排队和 Prefill；若 KV 使用率触顶并出现抢占，单纯调大 token budget 可能让问题更严重。

## 一个可复现的调参过程

固定模型、GPU、采样参数和请求样本，分别跑短 prompt、长 prompt、长输出及混合流量。逐步调整 token budget 和并发限制，每次只改一个变量。记录 TTFT/TPOT P50、P95、吞吐、排队时间、KV 使用率和抢占次数。

最终目标应是满足业务 SLO，而不是把 GPU 利用率推到 100%。交互式 Agent 更在意稳定的首 token 和 token 间隔；离线批处理通常更在意总吞吐和单位 token 成本。

## 自测

1. Continuous Batching 与静态 batch 的差别发生在请求生命周期的哪个位置？
2. Chunked Prefill 为什么可能改善 Decode 的 token 间隔，却不减少 prompt 的总计算量？
3. 当 TTFT 上升、TPOT 稳定时，为什么不应该先调整 Decode 参数？


## 参考资料

- [vLLM Documentation](https://docs.vllm.ai/en/stable/)
- [vLLM Architecture Overview](https://docs.vllm.ai/en/stable/design/arch_overview/)
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180)
- [vLLM Optimization and Tuning](https://docs.vllm.ai/en/stable/configuration/optimization/)
- [vLLM Scheduler Configuration](https://docs.vllm.ai/en/latest/api/vllm/config/scheduler/)
