# 谱域与空域图卷积

CNN 的卷积核在规则网格上滑动；图没有固定的左右上下邻域，因此图卷积需要重新定义“邻居信息如何合并”。谱域方法从图拉普拉斯矩阵的频谱出发，空域方法则直接在邻居节点之间传递消息。

## 从图拉普拉斯看谱域方法

给定邻接矩阵 A 和度矩阵 D，常见的对称归一化拉普拉斯为：

\[
L=I-D^{-1/2}AD^{-1/2}
\]

对 L 做特征分解，可以把节点信号变换到图频率空间。低频分量对应相邻节点变化较平滑的信号，高频分量对应相邻节点变化较剧烈的部分。谱域卷积在频率空间中定义滤波，再变回节点空间。

直接特征分解在大图上成本很高，而且特征基与图结构绑定。ChebNet 用切比雪夫多项式近似滤波器，避免显式构造完整特征向量，并能把 K 阶滤波器对应到 K-hop 邻域。

## 空域方法更直接

GraphSAGE、GAT 等方法直接对邻居表示做聚合或注意力加权。它们不需要先求图拉普拉斯的特征向量，更容易用于归纳到新节点或动态图。代价是聚合方式本身会影响表达能力，也需要处理邻居规模和采样问题。

GCN 可以看作一类特定的一阶近似传播方法，而不是所有图卷积的通用公式。谱域和空域不是互斥的物理世界，而是两种构造图滤波和消息传递的视角。

## 自测

1. 图拉普拉斯的低频和高频分别代表什么样的节点信号？
2. ChebNet 如何避免对大图直接做完整特征分解？
3. 空域方法为什么通常更容易扩展到新节点？

## 参考资料

- [Semi-Supervised Classification with Graph Convolutional Networks](https://arxiv.org/abs/1609.02907)
- [Convolutional Neural Networks on Graphs with Fast Localized Spectral Filtering](https://arxiv.org/abs/1606.09375)
- [Inductive Representation Learning on Large Graphs](https://arxiv.org/abs/1706.02216)
