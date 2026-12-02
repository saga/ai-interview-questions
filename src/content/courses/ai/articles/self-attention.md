# 自注意力机制

一段文本里，一个词的含义经常取决于远处的词。自注意力让每个 Token 根据当前内容，动态选择应该从其他 Token 读取多少信息。它不像固定窗口那样预先规定邻居，而是在每层计算数据相关的权重。

## Query、Key、Value 分别是什么

输入表示经过三个线性投影得到 Q、K、V。Query 表示当前 Token 想寻找什么；Key 表示其他 Token 提供了什么匹配线索；Value 是真正被读取的信息。

\[
Attention(Q,K,V)=softmax\left(\frac{QK^T}{\sqrt{d_k}}\right)V
\]

Q 与 K 的点积形成相关性分数，除以 \(\sqrt{d_k}\) 后做 Softmax，再用权重对 V 加权求和。

## 为什么需要缩放

若每个维度的 Q、K 分量方差约为 1，点积的方差会随维度增长。维度越大，logits 越容易变得很大，Softmax 进入饱和区后梯度可能变小。除以 \(\sqrt{d_k}\) 能把分数尺度稳定下来。

## 因果注意力与 Padding Mask

语言模型生成时必须防止看到未来 Token，因此会使用上三角方向的因果掩码。批量处理不同长度文本时，还要屏蔽 padding 位置，避免模型从填充值读取无效信息。

## 自测

1. Q、K、V 在线性注意力计算中分别承担什么作用？
2. 为什么点积注意力要除以平方根的头维度？
3. 因果掩码和 Padding Mask 分别解决什么问题？

## 参考资料

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/)
- [PyTorch Scaled Dot Product Attention](https://pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html)
