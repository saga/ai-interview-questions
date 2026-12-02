# SGLang：Runtime、调度与请求执行

客户端通过 OpenAI 兼容接口向 SGLang 发出请求，只是一次推理的起点。请求还要经过 HTTP 接入、协议解析、Tokenization、调度、Prefill、Decode、采样、Detokenization 和流式返回。任何一个阶段排队，都可能让用户觉得“模型很慢”。

## 一条请求在服务里经过什么

请求进入 API Server 后，运行时会把消息转换成模型所需的 token，并建立请求状态。Scheduler 管理等待和运行中的请求，决定哪些请求进入下一轮执行；Worker 执行模型计算并产生 token；结果再通过输出处理路径返回给客户端。

这不是简单的单线程函数调用。请求管理、CPU 侧处理和 GPU 执行之间存在队列与同步点。GPU 还没开始 Prefill 时，HTTP 请求可能已经被接受；GPU 已经生成 token 时，客户端也可能因为网络或流式消费速度而没有及时收到数据。

## Prefill 与 Decode 对调度的要求不同

Prefill 通常一次处理一段输入，计算密集；Decode 每轮为活动请求生成新 token，反复读取权重和 KV，通常更关注内存带宽与稳定的 token 间隔。调度器要把不同阶段的请求组合起来，既避免长 Prefill 持续打断 Decode，也避免长输入一直得不到处理。

Continuous Batching 允许已完成请求退出、新请求在后续执行轮次加入。它改善了请求生命周期利用率，但仍受到 KV 容量、token budget、最大并发和调度公平性的约束。

SGLang 还提供缓存感知调度相关能力。它可以利用已有前缀状态减少重复 Prefill，但如果只优先处理命中率高的请求，冷请求可能等待更久。需要观察等待时间分布，而不只是缓存命中率。

## 把延迟拆开定位

至少区分：

- **排队时间**：请求进入系统后，等待被调度的时间。
- **Prefill 时间**：处理未命中缓存的输入 token。
- **Decode 时间**：逐步生成输出 token。
- **返回时间**：Detokenization、网络发送和客户端消费。

如果 TTFT 高、TPOT 正常，先检查排队和 Prefill；如果 TTFT 正常但 TPOT 高，重点看 Decode 批次、KV 访问和 GPU 通信；如果 GPU 利用率低而端到端时间仍高，检查 Tokenization、CPU 调度、路由和网络。

SGLang 的 Prometheus 指标包含 TTFT、TPOT、prompt/generation token、token usage、cache hit rate 等。启动参数和指标名称可能随版本演进，生产仪表盘要以当前版本的 Production Metrics 文档为准。

## 一个排障例子

假设晚高峰时 API 请求量没有明显变化，但 TTFT P95 从 400ms 上升到 2s，TPOT P95 基本不变。此时先不要增加 Decode GPU。应先看等待队列、输入 token 数、缓存命中率、Prefill 处理时间和 CPU Tokenization。如果长文档请求比例突然上升，或者公共前缀命中率下降，首 token 就会变慢，而生成阶段仍可能保持原有速度。

反过来，如果 TTFT 稳定、TPOT 从 30ms 上升到 90ms，则更应该检查 Decode 资源、活动序列数、KV 访问、批次构成和 GPU 带宽。

## 自测

1. 为什么 HTTP 200 不能说明请求已经开始 Prefill？
2. TTFT 和 TPOT 分别更容易暴露哪一阶段的问题？
3. 缓存感知调度为什么需要同时监控冷请求的等待时间？


## 参考资料

- [SGLang Documentation](https://docs.sglang.ai/)
- [SGLang: Efficient Execution of Structured Language Model Programs](https://arxiv.org/abs/2312.07104)
- [PD Disaggregation](https://github.com/sgl-project/sglang/blob/main/docs/docs/advanced_features/pd_disaggregation.mdx)
- [SGLang Production Metrics](https://github.com/sgl-project/sglang/blob/main/docs/docs/references/production_metrics.mdx)
