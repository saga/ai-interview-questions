# 残差连接与 Residual Stream

深层网络训练时，信息和梯度都要经过许多层。如果每一层都必须重新构造完整表示，优化会变得困难。残差连接换了一个目标：让每层学习“在已有表示上需要修改多少”，而不是从零生成全部内容。

## 从 H(x) 改成 F(x)+x

普通网络层学习 \(H(x)\)。残差结构把它写成：

\[
y=F(x)+x
\]

其中 F(x) 是需要学习的变化量，x 沿着 shortcut 直接传到下一层。若理想映射接近恒等函数，网络只需让 F(x) 接近零，而不必用若干层复杂参数去近似恒等映射。

反向传播时，梯度可以沿 shortcut 直接回传；对输入的导数包含一个恒等项。这条路径不保证梯度永远稳定，但能显著改善深层网络的优化条件。

## Residual Stream 是 Transformer 的共同信息通道

在 Transformer 中，每层 Attention 和 MLP 通常对 residual stream 做增量更新。可以把它理解成一条贯穿整个网络的表示总线：Attention 把相关 token 的信息写入，MLP 在每个位置做特征变换，后续层继续读取和修正。

这解释了为什么很多 mechanistic interpretability 工作会观察 residual stream 中的信息方向。不过“方向”并不等于天然独立的语义变量，不能把一个激活维度直接解释成某个概念。

## Pre-LN 与 Post-LN

归一化放在残差分支之前还是之后，会改变深层网络的梯度和初始化行为。Pre-LN 常见于现代 decoder-only LLM；Post-LN 在原始 Transformer 中使用。它们不是可随意互换的装饰，架构改动需要重新验证训练稳定性和模型质量。

## 自测

1. 残差连接为什么让网络只需学习增量 F(x)？
2. Transformer 的 residual stream 在 Attention 和 MLP 之间承担什么作用？
3. Pre-LN 和 Post-LN 的差别为什么会影响深层训练？

## 参考资料

- [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385)
- [On Layer Normalization in the Transformer Architecture](https://arxiv.org/abs/2002.04745)
