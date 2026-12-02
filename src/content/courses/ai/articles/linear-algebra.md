# 线性代数与 Eckart–Young 定理

PCA、推荐系统、Embedding 压缩和低秩适配都离不开矩阵分解。关键不是会不会调用 SVD，而是理解它为什么能找到“最好的低秩近似”，以及这个结论在哪些误差度量下成立。

## SVD 把矩阵拆成什么

任意实矩阵 A 可以写成：

\[
A=U\Sigma V^T
\]

U 和 V 的列向量是正交方向，\(\Sigma\) 的对角线是奇异值，表示对应方向上的尺度。最大的奇异值对应最强的线性变化方向，后面的奇异值逐渐减小。

保留前 k 个奇异值和向量，就得到 rank-k 近似 \(A_k\)。Eckart–Young 定理说明，它在 Frobenius 范数和谱范数下都是最佳 rank-k 近似。

## 奇异值告诉你丢掉了多少信息

Frobenius 误差的平方等于被丢弃奇异值的平方和；谱范数误差则等于下一个奇异值。若奇异值快速衰减，低秩压缩可能很有效；若它们衰减缓慢，压缩到很低维就会损失大量信息。

## 不要把所有分解混为一谈

SVD 对一般矩阵都适用；特征分解要求方阵，并且常见的正交特征向量结论依赖对称矩阵。协方差矩阵是对称半正定，因此 PCA 可以通过其特征分解实现，也可以通过数据矩阵的 SVD 实现。

## 一个实际判断

若要压缩一个 4096 维 Embedding，先看奇异值谱和下游检索质量。只保留 256 维可能让存储减少，但如果相关信息分散在尾部方向，召回质量会下降。应在真实查询集上比较 Recall@k、延迟和内存，而不是只报告解释方差比例。

## 自测

1. SVD 中的奇异值代表什么？
2. Eckart–Young 定理在哪两种常见范数下给出最佳低秩近似？
3. 为什么 PCA 常用协方差特征分解或数据矩阵 SVD，而不是任意矩阵的特征分解？

## 参考资料

- [Matrix Computations](https://www.press.jhu.edu/books/title/10678/matrix-computations)
- [The Elements of Statistical Learning](https://hastie.su.domains/ElemStatLearn/)
- [Scikit-learn：PCA](https://scikit-learn.org/stable/modules/decomposition.html#pca)

## 用奇异值谱估算压缩损失

假设一个 Embedding 矩阵的前 64 个奇异值很大，之后迅速衰减。保留 rank=64 的近似可能仍保留大部分 Frobenius 能量；若奇异值下降很慢，截断到 64 维就会丢掉更多信息。

Eckart–Young 定理说明，在 Frobenius 范数和谱范数下，截断 SVD 是最佳 rank-k 近似。但“最佳矩阵重构”不等于“最佳业务效果”：向量检索可能更依赖少数低方差方向，分类任务也可能需要保留某些细微特征。

压缩后要回到下游任务验证 Recall@k、准确率或排序质量，不能只以矩阵重构误差决定最终维度。
