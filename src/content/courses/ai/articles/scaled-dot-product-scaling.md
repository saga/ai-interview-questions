# 缩放点积注意力（除以 √d_k）

点积注意力先计算 Query 和 Key 的内积，再经过 Softmax 得到权重。若每个向量分量独立、均值为零且方差约为 1，点积的方差会随维度 d_k 增长。维度越大，Softmax 输入越容易变得极端。

## 方差为什么增长

\[
q\cdot k=\sum_{i=1}^{d_k}q_i k_i
\]

每一项方差约为 1，求和后方差约为 d_k，标准差约为 √d_k。因此缩放点积注意力使用：

\[
softmax\left(\frac{QK^T}{\sqrt{d_k}}\right)V
\]

把分数尺度拉回相对稳定的范围，减少 Softmax 过早饱和。

## 为什么 Softmax 饱和会影响训练

当某个 logit 远大于其他值，Softmax 概率会接近 one-hot。许多位置的梯度会变小，训练早期不容易调整注意力分布。缩放因子不是数学装饰，而是影响优化稳定性的设计。

这个推导依赖独立、相似方差等简化假设。真实网络中的投影和归一化会改变分布，但缩放仍是有效的默认设计。

## 自测

1. 点积的方差为什么随头维度增长？
2. 除以 √d_k 如何改变 Softmax 输入尺度？
3. Softmax 过早饱和时梯度可能出现什么现象？

## 参考资料

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/)
