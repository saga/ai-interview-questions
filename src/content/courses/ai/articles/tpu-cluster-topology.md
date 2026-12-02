# TPU 集群拓扑与子切片降级

分布式训练中的通信成本不仅由 GPU/TPU 数量决定，也由设备之间的物理连接拓扑决定。TPU v5e Full Pod 使用 16×16 的二维 Torus 互连。理解切片形状和拓扑映射，才能正确估算集合通信路径。

## Mesh 与 Torus 的差别

二维 Mesh 中，边界设备没有跨边连接；二维 Torus 则在两个轴上都保留 wraparound 链路，让边界相连。若算法需要沿某个轴做 Ring collective，环回链路是否存在会影响通信路径。

## Slice 形状不等于完整 Pod 拓扑

一个作业可能只申请 Full Pod 的子切片。具体设备如何映射到物理拓扑、哪些轴保留环回链路，要看实际 slice topology，而不能仅从“2×8”或“4×4”这样的形状名称推断。

若某一轴不再周期环回，通信路径可能退化为非环拓扑。但延迟或通信步数是否翻倍，取决于实际算法、消息大小、链路争用和设备映射，不能当作固定规律。

## 工程验证

启动训练前先读取平台提供的拓扑信息，记录 slice 配置和设备坐标。用目标 collective 做微基准，比较 All-Reduce、All-Gather 和 Reduce-Scatter 的延迟与带宽。拓扑假设应由测量确认。

## 自测

1. 二维 Mesh 与二维 Torus 在边界链路上有什么差别？
2. 为什么不能只根据 slice 的逻辑形状推断物理环回链路？
3. 子切片退化后，为什么通信延迟不一定固定翻倍？

## 参考资料

- [Google Cloud TPU System Architecture](https://cloud.google.com/tpu/docs/system-architecture-tpu-vm)
- [Cloud TPU Topology](https://cloud.google.com/tpu/docs/topology)
- [TPU v5e](https://cloud.google.com/tpu/docs/v5e)
