# Transformer 总体架构

Transformer 改变了序列建模方式：它不再必须像 RNN 一样按时间步传递隐藏状态，而是通过自注意力让序列中的位置直接交换信息。训练时可以并行处理整段输入，这也是它成为大语言模型主流架构的重要原因。

## 一个 Decoder Block 做什么

典型 Transformer Block 包含注意力、前馈网络、残差连接和归一化。注意力层让每个位置从其他位置读取相关信息；MLP 对每个位置的表示做非线性变换；残差通路保留已有表示，帮助深层网络训练。

Decoder-only 模型使用因果注意力掩码，保证位置 t 只能看到自己和过去，不能在训练时偷看未来 Token。训练时整段序列可并行计算，但生成时仍需自回归地逐 Token 输出。

## 为什么 LLM 常用 Decoder-only

语言建模通常使用 next-token prediction。给定前面 Token，模型预测下一个 Token。Decoder-only 架构可以直接以这一目标训练，并在推理时使用 KV Cache 复用历史注意力状态。

Encoder-Decoder 结构在翻译、摘要等任务中也很有价值：Encoder 理解输入，Decoder 生成输出，并通过交叉注意力读取 Encoder 表示。不存在一个对所有任务都最优的架构。

## 规模扩大后，问题也变了

层数、隐藏维度、注意力头数和上下文长度决定参数量、激活内存和计算成本。部署还要考虑权重量化、KV Cache、并行策略和批调度。理解 Transformer 不应停留在模块图，还要理解训练和推理的资源差异。

## 自测

1. 自注意力和 MLP 在 Transformer Block 中分别负责什么？
2. 因果掩码为什么是 Decoder-only 语言模型的必要组件？
3. Decoder-only 与 Encoder-Decoder 在结构和常见任务上有什么区别？

## 参考资料

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)
- [The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/)

## 一轮文本如何经过 Decoder Block

输入 Token 先变成向量并加入位置信息，进入因果自注意力层。位置 t 可以读取自己和之前的 Token，却不能读取未来位置；Attention 输出通过残差路径与原表示合并，再经过归一化和 MLP，形成下一层的输入。

训练时整段文本的各个位置可以并行计算，因为因果掩码保证每个位置只看到合法前缀。生成时未来 Token 尚不存在，因此模型仍然要一个一个预测。KV Cache 保存过去位置的 Key/Value，避免每一步重算整个历史。

这也解释了训练和推理的资源差别：训练需要保存反向传播状态，推理则更关注权重读取、KV Cache 和活动请求调度。

## 为什么训练能并行，生成却不能一次完成

在训练时，完整句子已经存在。因果掩码让每个位置只看到自身及之前的 Token，因此模型可以一次并行计算所有位置的 next-token loss。生成时，下一个 Token 尚未产生，第二个 Token 的输入依赖第一个 Token 的输出，所以仍需按顺序推进。

KV Cache 保存已经计算过的 Key 和 Value，减少每一步重算历史，但不能消除自回归依赖。理解这一区别，有助于解释训练吞吐很高而在线 Decode 速度仍有限的现象。

例如，训练样本包含“服务启动失败，因为配置文件不存在”，因果掩码允许模型在预测“配置文件”之后读取前面的原因，而不允许它在预测前面的 Token 时读取未来的“失败”结果。
