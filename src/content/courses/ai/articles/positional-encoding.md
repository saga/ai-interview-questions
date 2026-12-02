# 位置编码策略

自注意力本身并不知道 Token 的先后顺序。若只把一组 Token 的向量交给注意力层，交换它们的顺序，模型可能得到相应置换后的结果，却无法从内容本身判断谁先谁后。位置编码就是把顺序信息加入表示。

## 绝对位置和相对位置

绝对位置编码给每个位置分配一个表示，再与 Token Embedding 相加或组合。原始 Transformer 使用正弦和余弦函数；后续模型也常用可学习位置向量。

相对位置方法则直接让注意力计算感知两个 Token 的距离或相对位置。RoPE 通过对 Query 和 Key 做位置相关旋转，让点积与相对偏移发生关系；ALiBi 则在注意力分数中加入与距离有关的偏置。

## 位置策略影响长度外推

训练时只见过较短序列的模型，未必能在更长序列上可靠工作。可学习绝对位置向量通常有明确的长度表；RoPE 和 ALiBi 等方法提供不同形式的外推行为，但也不能保证任意长度都有效。

上下文扩展常结合位置插值、频率缩放或训练继续预处理。要用真实任务验证：模型是否仍能找到长文档中的证据、保持指代一致，并处理远距离依赖。

## 自测

1. 自注意力为什么需要额外注入位置信息？
2. 绝对位置编码与相对位置编码主要差别是什么？
3. 为什么位置编码的外推能力不能只靠公式推断？

## 参考资料

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [RoFormer: Enhanced Transformer with Rotary Position Embedding](https://arxiv.org/abs/2104.09864)
- [Train Short, Test Long: Attention with Linear Biases](https://arxiv.org/abs/2108.12409)
