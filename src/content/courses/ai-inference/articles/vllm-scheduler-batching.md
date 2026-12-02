# vLLM：请求调度与 Continuous Batching

固定 batch 的问题在于请求长度和结束时间不同。一个请求只生成几十个 token，另一个可能生成数百个；短请求结束后，静态批次可能仍被长请求占着。在线服务很难用固定批次持续填满 GPU。

Continuous Batching 把调度粒度放到生成步骤。请求完成后，调度器可以把新请求加入正在运行的批次；等待队列中的请求也会根据显存预算和调度策略被接纳。它不是简单地把 batch size 调大，而是让请求生命周期动态变化。

Prefill 一次处理整段输入，通常有较高的并行计算量；Decode 每次只生成一个或少量 token，却要反复读取模型权重和历史 KV。长 Prefill 如果一次占用过多执行时间，可能让已有请求的 Decode 等待，表现为 TPOT 上升。

Chunked Prefill 把长输入拆成若干块执行，让调度器在块与块之间安排 Decode。它没有让 Prefill 的总计算量消失，而是控制单次 Prefill 对运行队列的占用时间。块越小，调度更灵活，但调度开销也可能增加；块越大，Prefill 效率可能更好，却更容易影响正在生成的请求。

TTFT 包含排队、输入处理和首 token 生成时间；TPOT 描述后续 token 的平均间隔。吞吐上升不代表每个用户都更快。压测至少要同时报告并发、输入/输出长度分布、TTFT 和 TPOT 的 P50/P95、总吞吐和错误率。

## 自测
1. Continuous Batching 与静态 batch 的调度时机有什么不同？
2. Chunked Prefill 为什么可能改善短请求的 TPOT，却不一定降低总计算量？
3. 为什么生产压测必须同时观察 TTFT、TPOT 和吞吐？
