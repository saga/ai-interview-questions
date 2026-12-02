# GNN 的表达能力：为什么 1-WL 测试是参照物

图神经网络把节点表示反复更新：每个节点收集邻居信息，再根据自身和邻居状态生成下一层表示。这个过程直观而强大，但也有一个边界：如果两个节点周围的结构在每一轮聚合后都看起来一样，模型就很难把它们区分开。

## Message Passing 的基本形式

多数消息传递 GNN 可以写成：

\[
h_v^{(k+1)}=\operatorname{UPDATE}\left(h_v^{(k)},
\operatorname{AGG}_{u\in N(v)}\operatorname{MESSAGE}(h_v^{(k)},h_u^{(k)})\right)
\]

第 k 层节点 v 汇总邻居表示，再更新自己的表示。关键在于 AGG 是否能保留邻居集合中的差异。常见的 sum、mean、max 各有信息损失方式：mean 对不同大小但相同均值的邻居集合可能给出同样结果；max 会丢掉数量信息。

## 1-WL 为什么常被拿来比较

Weisfeiler–Leman（1-WL）颜色细化算法反复用节点自身颜色和邻居颜色多重集合更新颜色。它是图同构检测中的经典启发式工具。大量标准 MPNN 的区分能力不超过 1-WL：若 1-WL 无法区分两张图，这类消息传递模型也无法通过结构表示把它们区分开。

GIN 使用足够有区分能力的聚合形式，能达到 MPNN 在 1-WL 意义下的表达上界。这里的“达到上界”并不意味着能区分所有非同构图，更不代表它在真实任务上一定优于其他 GNN。

## 什么时候需要更强的图表示

若任务依赖高阶子结构、环、局部 motif 或全局拓扑，普通 1-WL 级别的 MPNN 可能不够。可以考虑 k-WL 风格模型、子图 GNN、位置编码、随机特征或显式结构特征。它们通常增加计算和内存，必须结合图规模与目标任务评估。

## 自测

1. 为什么 mean 聚合可能无法区分两个大小不同但均值相同的邻居集合？
2. 标准 MPNN 与 1-WL 的表达能力关系是什么？
3. 要识别更高阶图结构，可以考虑哪些增强方式？

## 参考资料

- [How Powerful are Graph Neural Networks?](https://arxiv.org/abs/1810.00826)
- [Weisfeiler and Leman Go Neural](https://arxiv.org/abs/1905.01291)
- [A Gentle Introduction to Graph Neural Networks](https://distill.pub/2021/gnn-intro/)
