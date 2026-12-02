# 网络内规约与计算卸载

All-Reduce 通常由 GPU 执行规约，再通过网络传输中间结果。网络内规约（In-Network Reduction）把部分累加操作放到支持该能力的交换机硬件中，让数据在途完成规约，从而减少 GPU 端的中间计算和内存读写。

## 从软件 Ring All-Reduce 看成本

传统 Ring All-Reduce 中，GPU 反复读取分片、执行加法，再把结果发给下一台设备。中间结果可能占用 SM 算力和 HBM 带宽；在计算本身已经很重的训练任务中，这些资源会与前向和反向传播竞争。

## SHARP 解决什么问题

NVIDIA SHARP 等技术可以在支持的 InfiniBand 网络设备上执行集合规约。多个 GPU 把数据发送到网络，交换机在传输路径中聚合，再向目标节点提供规约后的结果。这样将部分规约从 GPU 转移到网络设备。

它的本质是计算卸载，不只是把数据传得更快。具体支持的操作、数据类型、拓扑和规模取决于网络设备与软件栈。

## 工程限制

不是所有网络和通信模式都支持网络内规约。小消息可能受启动延迟限制；某些 All-to-All 或特殊数据类型也未必能利用该能力。要在目标拓扑和消息大小下实测，并比较 GPU 利用率、HBM 读写和端到端训练时间。

## 自测

1. 网络内规约相对软件 Ring All-Reduce 把哪部分计算从 GPU 卸载出去？
2. 为什么它的本质是计算卸载，而不只是高带宽传输？
3. 哪些条件会限制网络内规约带来的性能收益？

## 参考资料

- [NVIDIA SHARP](https://docs.nvidia.com/networking/display/sharpv300)
- [MPI Allreduce](https://www.mpi-forum.org/docs/)
- [NVIDIA Collective Communication Library (NCCL)](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/)
