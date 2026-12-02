# MoE 混合专家：参数很多，为什么每个 Token 不用计算全部参数

Mixture of Experts（MoE）把模型中的部分计算替换为多个专家网络，并由 Router 为每个 Token 选择少数专家执行。模型总参数量可以很大，但每个 Token 只激活其中一部分参数，因此计算量增长不像密集模型那样随总参数量同步增加。

## Router 如何选择专家

对每个 Token，Router 计算它与多个专家的匹配分数，选择 Top-K 个专家。Token 被分发到对应专家网络，完成计算后再按路由权重组合输出。

这要求系统在 GPU 之间传输 Token。专家分布在不同设备时，路由可能触发 All-to-All 通信；因此 MoE 的瓶颈不只是矩阵乘法，还可能是网络、负载不均衡和小批量专家计算效率。

## 总参数与激活参数

总参数决定权重存储需求；激活参数更接近每个 Token 实际参与计算的模型规模。MoE 可以用较低的每 Token 计算成本获得较大的模型容量，但所有专家权重仍需在集群中存放，不能把“稀疏激活”理解成“显存只需要存激活参数”。

## 专家负载为何重要

如果 Router 总是把大部分 Token 发给少数专家，热点专家会成为瓶颈，其他专家却闲置。训练时常用负载均衡损失或容量限制来改善路由分布。部署时还要监控专家 Token 数、丢弃率和跨设备流量。

## 自测

1. MoE 的 Router 为每个 Token 做什么？
2. 为什么激活参数量减少并不代表总权重显存也按同样比例减少？
3. 专家负载不均衡会怎样影响分布式推理？

## 参考资料

- [Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer](https://arxiv.org/abs/1701.06538)
- [Switch Transformers](https://arxiv.org/abs/2101.03961)
- [DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model](https://arxiv.org/abs/2405.04434)
