# 深层 GNN 与过平滑

GNN 层数增加，理论上每个节点可以看到更远的邻居。但层数并不是越多越好。很多图卷积反复聚合邻居后，节点表示会逐渐变得相似，最后失去区分能力，这就是过平滑（over-smoothing）。

## 为什么表示会越来越像

以归一化邻接矩阵 A 和特征矩阵 X 为例，简化的图卷积可以看作反复应用某种图传播算子：

\[
H^{(k+1)}=\sigma(\tilde A H^{(k)}W^{(k)})
\]

反复传播会强化图上的低频成分，节点之间的表示差异逐渐衰减。图的连通结构、归一化方式和网络参数都会影响速度，但“多堆几层就能无限扩大有效感受野”并不成立。

## 常见缓解方式

DropEdge 在训练时随机删除部分边，减少信息反复混合；Jumping Knowledge（JK-Net）把不同层的表示结合起来，避免只保留最深层的状态；残差连接和归一化也能改善优化与信息流动。

需要区分过平滑和过挤压（over-squashing）。前者是不同节点表示趋同；后者是大量远距离信息被压缩进固定维度向量，导致信息无法充分传递。两者可能同时出现，但原因和解决方法并不完全相同。

## 诊断方式

可以测量不同节点表示之间的余弦相似度、类间/类内距离和图 Dirichlet 能量。若层数加深后同类与异类表示都趋同，可能是过平滑；如果远距离关系无法被传播，即使表示没有完全相同，也可能是过挤压。

## 自测

1. 过平滑为什么会让节点分类区分度下降？
2. DropEdge 和 JK-Net 分别怎样缓解深层 GNN 的问题？
3. 过平滑与过挤压的区别是什么？

## 参考资料

- [Deep Graph Infomax](https://arxiv.org/abs/1809.10341)
- [DropEdge: Towards Deep Graph Convolutional Networks](https://arxiv.org/abs/1907.10903)
- [Representation Learning on Graphs with Jumping Knowledge Networks](https://arxiv.org/abs/1806.03536)
