# SGLang：Prefill / Decode 分离部署

Prefill 一次处理完整输入，通常有较高的计算密度；Decode 每生成一个 token，都要访问模型权重和已有 KV Cache，常常更受内存带宽限制。把两种工作放在同一组 GPU 上，调度器必须在长 Prefill 和持续 Decode 之间协调资源。长输入可能打断其他请求的 token 生成节奏。

Prefill/Decode Disaggregation（PD 分离）把两阶段放到不同的推理实例。Prefill 实例负责读取 prompt、计算 KV Cache；随后把对应 KV 状态传到 Decode 实例，由后者继续生成。两侧可以分别配置 GPU 数量、并行策略和扩缩容方式。

分离并不是把两个服务简单部署到不同机器。系统必须知道某个请求在哪个 Prefill 实例完成计算、应该交给哪个 Decode 实例，并把 KV 状态可靠地传过去。传输涉及网络带宽、数据布局、GPU 拓扑、缓冲区、请求取消和超时。KV 传输如果比本地重新计算还慢，分离就没有意义。

容量也要成对规划。Prefill 过多而 Decode 不足，会让 KV 在交接处等待；Decode 资源过多而 Prefill 不足，则会出现生成资源空闲。路由策略需要考虑两侧队列、可用 KV 空间和传输链路状态。

PD 分离更适合 Prefill 与 Decode 负载差异明显、请求规模足够大、网络和 GPU 互联能够支撑 KV 传输的场景。小规模部署、短 prompt 或低并发服务，额外的网络和运维复杂度可能超过收益。部署前必须核对当前版本支持的模型、并行布局、传输后端和功能限制。

## 自测
1. PD 分离为什么能让 Prefill 和 Decode 分别优化？
2. KV Cache 传输会引入哪些新的瓶颈和故障点？
3. 什么样的 workload 不适合引入 PD 分离？

## 评估传输是否划算

PD 分离的收益来自两侧可以独立配置资源，但每个请求都多了一次 KV 交接。评估时需要把 Prefill 计算时间、KV 序列化或布局转换时间、网络传输时间、Decode 等待时间和生成时间放到同一条时间线上。若 KV 体积很大、网络拥塞或两侧 GPU 拓扑不匹配，交接成本可能吞掉 Prefill/Decode 分开调度的收益。

容量规划要同时考虑 Prefill 和 Decode 的排队长度。Prefill 实例过少会延迟首 token，Decode 实例不足会让已经算好的 KV 等待；两侧扩容速度也可能不同。还要演练 Prefill 节点失败、Decode 节点不可用、请求取消和 KV 传输超时，确认路由能回收资源并避免请求永久挂起。
