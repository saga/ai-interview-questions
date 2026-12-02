# MoE 专家并行的 All-to-All 通信

MoE 模型把不同 Expert 放在不同 GPU 上。Router 为每个 Token 选择专家后，需要把 Token 从源 GPU 发送到拥有目标专家的 GPU，再把专家计算结果送回原位置。这一步需要 All-to-All 通信。

## 为什么是 All-to-All

假设每张 GPU 都持有一部分 Token，而每个 Token 被分配到不同 GPU 上的专家。发送前的数据按源 GPU 排列；接收端需要按目标 Expert 重新分组。这个过程相当于对分布式 Token 矩阵做转置和重排。

All-to-All 允许每个源设备向多个目标设备发送不同数据块，不是把同一份内容广播给所有人。

## 它与 Tensor Parallel 的通信不同

Tensor Parallel 常在层内使用 All-Reduce、All-Gather 或 Reduce-Scatter，同步分片矩阵运算。Expert Parallel 的 All-to-All 则承担 Token 的动态路由与重排。两者的消息模式和瓶颈不同，不能只用一个“网络带宽”指标概括。

## 为什么规模扩大后容易成为瓶颈

Expert 数增加、路由分布不均、Token 数较小或跨节点流量上升，都可能降低通信效率。热点专家会让部分设备拥塞；Token 分发完成后，专家计算本身也可能因负载不均而等待。

## 优化方向

检查专家放置、路由负载、跨节点流量和通信分块；必要时调整 Expert Parallel 与 Tensor Parallel 的组合。评估要同时记录 All-to-All 时间、专家负载、GPU 利用率和端到端 Token 吞吐。

## 自测

1. 为什么 MoE 路由需要 All-to-All，而不是 Broadcast？
2. 专家并行的 All-to-All 与 TP 的 All-Reduce 范式有何差别？
3. EP 规模扩大时，哪些因素会让通信成为主导瓶颈？

## 参考资料

- [GShard: Scaling Giant Models with Conditional Computation](https://arxiv.org/abs/2006.16668)
- [Switch Transformers](https://arxiv.org/abs/2101.03961)
- [DeepSeek-V2](https://arxiv.org/abs/2405.04434)
