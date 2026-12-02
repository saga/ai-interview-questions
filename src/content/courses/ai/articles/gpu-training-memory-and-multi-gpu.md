# 训练显存和多卡开销来自哪里

GPU 训练的显存不只由模型参数决定。训练时还要存梯度、优化器状态、前向激活和算子临时工作区；数据在 CPU 和 GPU 之间移动也有成本。多卡训练可以扩大有效计算资源，却要付出通信和同步开销。

## 先拆开显存账单

以 Adam 训练的全精度模型为例，参数、梯度和两组优化器矩估计都会占用显存；前向过程中需要保留的激活往往随 batch size、序列长度、分辨率和网络深度变化。混合精度可能降低部分张量的存储和计算成本，但优化器状态或主权重可能仍使用 FP32。

激活 checkpointing 会在反向时重新计算部分前向结果，用计算换显存。它适合激活占用较高的模型，但会增加训练时间；是否划算应根据实际瓶颈测量。

## GPU 利用率低不一定是算力不足

数据加载、CPU 预处理、主机到设备传输、频繁的小 kernel launch 和同步等待都可能让 GPU 空闲。若每步都把 loss 转成 Python 标量，可能触发设备同步；若 dataloader 无法及时供数，增加 GPU 数量也不能解决输入瓶颈。

对单卡训练，先用 profiler 看算子时间、内存拷贝和空闲区间，再调 batch size、数据预取、pin memory 或算子融合。不要只盯着 GPU utilization 百分比。

## 数据并行需要梯度同步

Distributed Data Parallel 通常让每张卡持有模型副本和不同数据分片，反向时通过 collective communication 聚合梯度，再让各副本执行一致更新。global batch 大致是每卡 batch 乘以卡数；梯度累积会进一步改变每次更新对应的样本量。

多卡扩展不是免费的。若单卡 batch 太小、模型计算量低或通信网络较慢，梯度 all-reduce 可能抵消增加的计算资源。跨节点训练还要考虑网络带宽、拓扑和通信重叠。

## 做可复现的性能测量

区分冷启动、数据预热和稳定训练阶段；记录 step time 分布而不只看平均值，并分别测数据加载、前向、反向、优化器和通信。同步 CUDA 事件或 profiler 的方式要正确，否则异步执行会让计时结果失真。

比较多卡效率时，报告吞吐、global batch、每步时间、GPU 数量和精度设置。模型放进显存不代表训练已经被 GPU 加速，端到端性能需要从数据入口测到参数更新。

## 自测

1. Adam 全精度训练为什么会比参数本身占用更多显存？
2. GPU 利用率偏低时，哪些 CPU 或传输环节可能是瓶颈？
3. 数据并行增加 GPU 后，为什么还需要关注 all-reduce 通信时间？

## 参考资料

- [D2L 中文版对应章节](https://zh.d2l.ai/chapter_computational-performance/multiple-gpus.html)
- [PyTorch 官方文档](https://pytorch.org/docs/stable/notes/cuda.html)
