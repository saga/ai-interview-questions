# 自注意力机制

一段文本里，一个词的含义经常取决于远处的词。自注意力让每个 Token 根据当前内容，动态选择应该从其他 Token 读取多少信息。它不像固定窗口那样预先规定邻居，而是在每层计算数据相关的权重。

## Query、Key、Value 分别是什么

输入表示经过三个线性投影得到 Q、K、V。Query 表示当前 Token 想寻找什么；Key 表示其他 Token 提供了什么匹配线索；Value 是真正被读取的信息。

\[
Attention(Q,K,V)=softmax\left(\frac{QK^T}{\sqrt{d_k}}\right)V
\]

Q 与 K 的点积形成相关性分数，除以 √d_k 后做 Softmax，再用权重对 V 加权求和。

## 为什么需要缩放

若每个维度的 Q、K 分量方差约为 1，点积的方差会随维度增长。维度越大，logits 越容易变得很大，Softmax 进入饱和区后梯度可能变小。除以 √d_k 能把分数尺度稳定下来。

## 因果注意力与 Padding Mask

语言模型生成时必须防止看到未来 Token，因此使用因果掩码。批量处理不同长度文本时，还要屏蔽 padding 位置，避免模型从填充值读取无效信息。

## 自测

1. Q、K、V 在线性注意力计算中分别承担什么作用？
2. 为什么点积注意力要除以平方根的头维度？
3. 因果掩码和 Padding Mask 分别解决什么问题？

## 参考资料

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/)
- [PyTorch Scaled Dot Product Attention](https://pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html)

## 用一个歧义句理解 Q、K、V

句子“王经理告诉李经理他会负责上线”里，“他”可能指王经理，也可能指李经理。Query 表示当前 Token 需要寻找怎样的上下文，Key 提供匹配线索，Value 提供被聚合的信息。模型通过训练学习怎样为不同上下文分配注意力权重。

注意力分数高只表示当前计算中某个位置对输出贡献较大，不能直接解释为模型“认为这个词最重要”。若要验证某个 Token 是否因果影响结果，需要做遮蔽或激活干预，再比较输出变化。

在代码和长文本任务中，因果掩码、Padding Mask 和位置编码也会共同影响可见上下文。调试时要区分模型没有注意到证据，还是证据根本没有进入可见范围。

## 遮蔽一个 Token，能说明什么

例如句子“会议因为服务器故障而延期”，若遮蔽“服务器故障”，模型可能更难预测“延期”的原因；但如果上下文中另一句已说明故障，输出可能几乎不变。单次遮蔽测试只能说明模型在这一输入下的变化，不能直接证明某个 Token 是唯一原因。

分析注意力时，应结合输入干预、激活干预和多个样本。注意力分数是信息路由的一部分，不是因果解释的完整替代。
