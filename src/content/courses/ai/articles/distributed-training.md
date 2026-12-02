# 分布式训练并行策略

当模型和数据大到单张 GPU 无法承载时，需要把训练拆到多卡或多节点。常见并行方式有 Data Parallel、Tensor Parallel、Pipeline Parallel 和 Expert Parallel。它们切分的对象不同，通信模式和适用场景也不同。

## Data Parallel

每张 GPU 保存一份模型副本，处理不同数据批次，然后同步梯度或参数更新。它适合模型能放进单卡、但希望提高总吞吐的场景。代价是每张 GPU 都要保存模型状态和优化器状态。

## Tensor Parallel

把单层矩阵运算切分到多张 GPU。它能让单个大模型层跨卡执行，但每层通常需要集合通信。GPU 间互联带宽和延迟对效果影响很大。

## Pipeline Parallel

把不同模型层放到不同设备，输入按 Micro-batch 在流水线中传递。它降低单卡存放的层数，但会出现 Pipeline Bubble；Micro-batch 数量和阶段划分影响设备利用率。

## FSDP 与 ZeRO

全分片数据并行把参数、梯度和优化器状态分片存储，需要时再 All-Gather 参数，反向后 Reduce-Scatter 梯度。它减少单卡常驻状态内存，但会增加通信、重计算或参数预取管理。

## 自测

1. Data Parallel 与 Tensor Parallel 分别切分什么？
2. Pipeline Parallel 为什么会出现 Bubble？
3. FSDP/ZeRO 降低显存的代价是什么？

## 参考资料

- [Megatron-LM](https://arxiv.org/abs/1909.08053)
- [ZeRO: Memory Optimizations Toward Training Trillion Parameter Models](https://arxiv.org/abs/1910.02054)
- [PyTorch Distributed Overview](https://pytorch.org/tutorials/beginner/dist_overview.html)
