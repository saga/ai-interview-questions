# 大规模 GNN：邻居采样与图批处理

图神经网络在小图上可以一次把整张图放进显存，但在亿级节点的社交图或推荐图上，整图训练通常不可行。原因之一是邻居数会随 GNN 层数迅速扩张：每多一层，就要考虑更远一跳的邻居。

## 邻居爆炸是什么

若每个节点平均采样 S 个邻居，堆叠 L 层，单个目标节点理论上会触及约 \(S^L\) 个路径位置。比如每层采样 15 个邻居，三层就有 3375 个邻居位置，多个目标节点之间还可能重复访问。实际唯一节点数会因重叠而减少，但成本仍会迅速增长。

## 三类采样粒度

Node-wise sampling 为每个目标节点独立采样邻居，适合小批量局部训练，但不同目标节点可能重复采样同一节点。Layer-wise sampling 每层为整个 batch 采样一组节点，能共享计算，但采样关系更复杂。Subgraph-wise sampling 先抽一个子图，再在其中训练，能利用图内局部结构。

GraphSAINT 通过子图采样并对节点和边损失做校正，降低采样分布偏差。不同方法在邻居覆盖、梯度方差、重复计算和并行效率之间取舍，没有一种采样策略对所有图任务都最好。

## 不要只看采样速度

采样会改变训练时模型看到的邻居分布。若重要邻居被遗漏，Recall 可能下降；若采样过多，显存与 I/O 又会成为瓶颈。评估时同时观察训练吞吐、GPU 利用率、采样时间、验证质量，以及高阶节点和长尾节点表现。

## 自测

1. 为什么增加 GNN 层数会引发邻居数量快速增长？
2. Node-wise、Layer-wise 和 Subgraph-wise 采样分别按什么粒度组织样本？
3. GraphSAINT 为什么需要对采样偏差进行校正？

## 参考资料

- [Inductive Representation Learning on Large Graphs (GraphSAGE)](https://arxiv.org/abs/1706.02216)
- [GraphSAINT: Graph Sampling Based Inductive Learning Method](https://arxiv.org/abs/1907.04931)
- [Cluster-GCN](https://arxiv.org/abs/1905.07953)
