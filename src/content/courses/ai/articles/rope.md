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

## 位置缩放为什么不能只看公式

某模型训练时最长只有 8K Token，部署时希望输入 64K。RoPE 的旋转频率可以通过 scaling 调整，但模型是否能够理解远距离关系，还取决于训练数据和注意力行为。把频率缩放后能计算 64K 位置，不等于模型已经学会在 64K 文档中找到早期定义。

可以把同一条证据分别放在第 1K、第 8K 和第 48K 位置，插入无关段落，再测量模型是否能正确引用。若只有短距离位置有效，应继续训练或调整上下文策略，而不是只增大服务端 max_model_len。

位置扩展还会增加 Prefill 计算和 KV Cache 占用，必须同时评估质量、显存和并发容量。

## 例如：把 8K 上下文扩到 64K

假设模型原本只在 8K Token 训练，服务端把最大输入改为 64K。RoPE scaling 可以调整远距离旋转角度的分布，但模型不一定学会利用早期信息。可以把同一条约束分别放在第 2K、第 20K 和第 55K 位置，观察模型是否仍能正确引用，避免只用“请求没有报长度错误”作为成功标准。

长上下文扩展还会提高 KV Cache 和 Prefill 成本，质量和容量要一起验收。
