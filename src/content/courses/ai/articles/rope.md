# RoPE 旋转位置编码

RoPE（Rotary Position Embedding）不是把一个位置向量简单加到 Token Embedding 上，而是对注意力里的 Query 和 Key 做位置相关的旋转。这样 Query 与 Key 的点积会自然包含相对位置偏移信息。

## 从二维旋转理解

把向量的两个分量看成二维平面上的一个点。位置 m 对应旋转角度 mθ：

\[
R(m\theta)=
\begin{bmatrix}
\cos(m\theta)&-\sin(m\theta)\\
\sin(m\theta)&\cos(m\theta)
\end{bmatrix}
\]

把 Query 和 Key 的对应二维分量分别旋转后，二者点积会依赖 m-n 这样的相对位置差。这让注意力分数同时保留内容相似度和位置信息。

## 多频率旋转

RoPE 把隐藏维度分成多个二维分量组，不同组采用不同旋转频率。低频变化较慢，能表达更长距离的位置变化；高频变化较快，能表达较细的相对位置差异。

## 长上下文为什么还要做 scaling

当推理长度超出训练时的范围，旋转角度可能落在模型没有充分学习的区域。位置插值和频率缩放等方法会调整位置或频率分布，让模型在更长序列上保持稳定，但具体效果依赖模型训练方式。

不要把“RoPE 支持长上下文”理解为无需验证。长上下文还受注意力计算、KV Cache、训练数据和模型注意力行为影响。

## 自测

1. RoPE 旋转的是注意力中的哪两个张量？
2. 为什么 Query 和 Key 的旋转点积会体现相对位置？
3. RoPE scaling 为什么仍需要在真实长上下文任务上验证？

## 参考资料

- [RoFormer: Enhanced Transformer with Rotary Position Embedding](https://arxiv.org/abs/2104.09864)
- [Position Interpolation](https://arxiv.org/abs/2306.15595)
- [YaRN: Efficient Context Window Extension](https://arxiv.org/abs/2309.00071)
