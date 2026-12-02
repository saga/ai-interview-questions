# SGLang：Prefill / Decode 分离部署

大模型推理包含两个工作阶段。Prefill 处理整段输入 prompt，通常计算密集；Decode 每轮生成一个或少量 token，需要持续读取模型权重和历史 KV Cache，通常更受内存带宽影响。把两种工作放在同一组 GPU 上，调度器必须在长 Prefill 和正在生成的请求之间分配资源。

## 为什么考虑分离

假设一个用户提交 20K token 的长文档，同时有 30 个用户在进行短对话。长文档的 Prefill 可能占用较多计算资源，让短对话的 Decode 等待，用户看到的就是 token 间隔突然变长。

PD Disaggregation 把 Prefill 和 Decode 放到不同推理实例：Prefill 节点处理输入并生成 KV Cache，Decode 节点接收 KV 后继续生成。两侧可以分别扩缩容、选择并行策略和分配 GPU 资源。

这不是简单地在两个端口部署同一个服务。系统还要完成请求配对、KV 传输、状态同步、失败恢复和资源回收。SGLang 当前文档列出 Mooncake 和 NIXL 等传输引擎；具体后端能力、模型支持和限制会随版本变化。

## KV 传输可能吃掉收益

假设 Prefill 在 300ms 内完成，但产生了 20GB 的 KV 数据。如果传输链路有效带宽只有 20GB/s，理论传输时间就接近 1 秒，还没算协议、同步和排队。把阶段拆开后，用户反而更晚拿到首 token。

因此必须把一次请求的时间拆成 Prefill 计算、KV 布局转换、传输、Decode 等待和首 token 生成。只有当分离后的调度收益大于 KV 交接成本，PD 才值得采用。

## 两侧容量要一起规划

Prefill GPU 太少，会导致输入排队；Decode GPU 太少，已经算好的 KV 会在交接后等待。两侧扩容比例应来自真实 prompt 长度、输出长度和到达速率，而不是固定按 1:1 分配。

还要考虑 KV 目的端的容量预留。若 Decode 端没有可用 KV 空间，Prefill 即使完成，也无法顺利交接。SGLang 的 PD 文档描述了不同 Decode allocation policy；例如延迟分配目的 KV 槽位可以缓解长 Prefill 提前占用 Decode 容量的问题，但它有版本和配置限制，不能直接视为普遍优化。

## 故障路径比正常路径更重要

至少演练以下情况：Prefill 节点完成计算后失联、Decode 节点在接收 KV 时退出、网络传输超时、客户端取消请求、请求重试以及两侧版本或布局不一致。系统必须知道哪些 KV 已经传输、哪些资源需要回收，以及重试是否会重复占用容量。

## 什么时候不值得分离

低并发、短 prompt、单机小模型通常没有足够的阶段争用，额外网络传输和运维复杂度可能超过收益。PD 更适合规模足够大、Prefill 与 Decode 负载明显不同、并且节点间有足够带宽的服务。

## 自测

1. PD 分离为什么可能改善 Decode 的稳定性？
2. 为什么 KV 传输时间必须计入 TTFT？
3. Prefill 端资源充足而 Decode 端容量不足，会出现什么现象？


## 用简单的带宽估算先筛掉不合适的方案

假设一条长 prompt 的 Prefill 产生 12 GiB KV，传输链路的有效带宽为 24 GiB/s，理想情况下传输也需要约 0.5 秒。真实耗时还要加上握手、数据布局转换、排队和同步。如果本地统一实例只需 350ms 就能进入 Decode，那么这组参数下拆分很可能得不偿失。这个估算不能代替压测，但可以在搭建多机集群前排除明显不合理的方案。

还应分别测量不同输入长度的 KV 大小。KV 数据量通常随上下文长度增长，但模型结构、KV 精度、并行切分和注意力类型都会改变实际传输量。不要用模型权重文件大小估算 KV 传输量，两者不是同一种数据。

## 参考资料

- [SGLang Documentation](https://docs.sglang.ai/)
- [SGLang: Efficient Execution of Structured Language Model Programs](https://arxiv.org/abs/2312.07104)
- [PD Disaggregation](https://github.com/sgl-project/sglang/blob/main/docs/docs/advanced_features/pd_disaggregation.mdx)
