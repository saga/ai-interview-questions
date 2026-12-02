# 集合通信原语与 All-Reduce 拆解

分布式训练中，多个设备需要交换张量、同步梯度或共享参数。集合通信（Collective Communication）把这些常见通信模式抽象成 All-Reduce、All-Gather、Reduce-Scatter、Broadcast 和 All-to-All 等原语。

## All-Reduce 可以拆成两步

All-Reduce 先对各设备对应的数据分块做规约，再把规约结果分发给所有设备。Ring 实现通常拆成：

1. Reduce-Scatter：每台设备持有部分规约后的结果。
2. All-Gather：把各部分结果收集到每台设备，最终所有设备得到完整结果。

在对称的 1D Ring 实现中，两阶段传输的数据量和步数相同。若张量大小为 S、设备数为 N，每阶段每台设备大约发送 \((N-1)S/N\) 数据，总量约为 \(2(N-1)S/N\)。实际耗时还受带宽、延迟和拓扑影响。

## FSDP / ZeRO 如何利用拆解

FSDP 在前向计算前 All-Gather 当前层参数；反向时使用 Reduce-Scatter 将梯度分片回各设备。这样每张 GPU 不必始终保存完整模型状态，但需要付出参数收集和梯度分发的通信成本。

## 不同原语不能互换

All-Gather 是把分片拼成完整张量；Reduce-Scatter 是先规约再分片；All-to-All 则将每个源设备的不同数据块发送到不同目标设备，常用于 MoE 专家分发。选择错误会造成多余数据复制或无法表达目标通信模式。

## 自测

1. All-Reduce 为什么能拆成 Reduce-Scatter 和 All-Gather？
2. 1D Ring 中两个阶段为什么具有对称通信量？
3. FSDP 在前向和反向分别使用哪些集合通信？

## 参考资料

- [PyTorch Distributed Collective Functions](https://pytorch.org/docs/stable/distributed.html#collective-functions)
- [ZeRO: Memory Optimizations Toward Training Trillion Parameter Models](https://arxiv.org/abs/1910.02054)
- [Megatron-LM](https://arxiv.org/abs/1909.08053)

## 用四张 GPU 做一次梯度同步

假设四张 GPU 各自计算出一份梯度分片，训练框架需要让它们得到一致的全局梯度。All-Reduce 会先对相同位置的梯度求和或平均，再把结果交给所有设备。若使用 Ring 算法，可分成 Reduce-Scatter 和 All-Gather：第一阶段每台设备留下部分规约结果，第二阶段再收集完整向量。

这与 All-Gather 不同：All-Gather 只拼接分片，不做求和；Reduce-Scatter 则先规约，再让每台设备只保留结果的一部分。MoE 的 Token 路由又需要 All-to-All，因为每台 GPU 要把不同 Token 发送给不同专家。

调试通信性能时，要结合张量大小、设备数和拓扑查看原语耗时。不能只看 NCCL 是否成功初始化，就认为通信已经达到预期带宽。
