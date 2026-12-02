# GPU 集群 Fat-Tree 双切带宽

大规模训练的 GPU 之间需要交换参数、梯度和激活。网络拓扑决定了通信流量如何穿过交换机，以及集群在不同分区之间能承载多少流量。Fat-Tree 常用于构建多层、可扩展的数据中心网络。

## 双切带宽看什么

把集群节点划分成两个集合，所有从一侧流向另一侧的通信会穿过某个网络 Cut。若网络是无超售 Full Fat-Tree，上下行链路配置保证网络交换容量与节点注入能力匹配。

在理想均衡、单向流量且无额外链路故障的情况下，跨区吞吐上限受两侧较小一侧的总注入带宽限制：

\[
B_{cut}\le \min(N_A,N_B)\times B_{node}
\]

其中 N_A、N_B 是两侧节点数，B_node 是单节点可用注入带宽。较大一侧无法凭空向较小一侧发送超过其接收注入能力的数据。

## 常见误算

不能把两侧节点数相加后乘单节点带宽，也不能只取较大侧或取两侧节点数之差。这里计算的是从一个集合到另一个集合的单向流量上限；双向同时通信、链路争用和协议开销应另外核算。

## 为什么 GPU 集群需要这个指标

分布式训练可能由 All-Reduce、All-to-All 或参数同步主导。若切分后的网络带宽不够，GPU 会等待通信，即使每张卡的计算能力很强也无法获得线性扩展。

## 自测

1. 网络 Cut 为什么限制跨区单向吞吐？
2. Full Fat-Tree 的无超售意味着什么？
3. 为什么跨区带宽上限取决于两侧较小一侧的注入能力？

## 参考资料

- [Jellyfish: Networking Data Centers Randomly](https://research.google/pubs/jellyfish-networking-data-centers-randomly/)
- [Fat-Tree Data Center Network](https://doi.org/10.1145/1282380.1282386)
- [NVIDIA Networking Documentation](https://docs.nvidia.com/networking/)

## 不对称切分为什么受小侧限制

假设网络被切成两部分：A 侧有 16 台 GPU 节点，B 侧只有 4 台，每台节点可持续注入 100 Gbit/s。若所有数据都从 A 发往 B，B 侧最多只能接收约 4×100=400 Gbit/s；A 侧有 16 台节点并不能把接收端能力提高到 1600 Gbit/s。

因此单向 Cut 带宽要受两侧较小一侧的注入能力约束。这个估算还没有考虑协议开销、链路争用和交换机过订阅，真实值通常更低。

集群训练若频繁跨这条 Cut 做 All-Reduce 或 All-to-All，GPU 可能等待网络数据而不是执行矩阵计算。拓扑设计应和并行切分一起考虑，而不是只按 GPU 数量估算扩展能力。
