# Seq2Seq 编码器—解码器架构

Seq2Seq 把输入序列映射成输出序列。编码器读取源序列并形成状态表示，解码器再以这些状态为条件逐步生成目标序列。机器翻译、摘要和对话生成都可以用这种结构描述，具体实现可以使用 RNN，也可以使用 Transformer。

## 编码器和解码器怎样配合

编码器按输入顺序读取 token，输出最终状态或整段隐藏状态序列。最简单的模型把固定长度的上下文向量交给解码器；注意力机制则允许解码器在每个输出步访问不同的编码器状态，减轻长输入被压缩进一个向量的压力。

解码器通常从 BOS（beginning of sequence）标记开始，生成一个 token 后把它作为下一步输入，直到 EOS 或达到长度上限。训练时使用真实目标 token 的安排与推理时使用模型自身预测的安排不同。

## Teacher forcing 带来训练与推理差距

Teacher forcing 在训练时把上一个真实目标 token 作为下一步输入，使模型在正确历史上下文下学习下一个 token。推理时拿不到真实目标，只能使用模型先前生成的 token。如果模型早期生成错误，后续输入分布就可能偏离训练时常见的真实前缀。

这类 exposure bias 不是简单地说明 teacher forcing 错误，而是提醒训练和生成阶段的条件分布不同。调节训练策略时要兼顾优化稳定性和推理时的真实输入路径。

## padding mask 与终止标记

批量处理不同长度序列时，padding token 不应被当作真实内容参与注意力或损失。源序列和目标序列的 mask 作用可能不同：编码器需要排除 padding，解码器还需要防止当前位置读取未来 token。BOS 和 EOS 标记决定生成从哪里开始、何时结束。

若 EOS 被错误地排除在目标损失之外，模型可能难以学会结束；若 padding 参与损失，模型会浪费容量拟合填充符号。

## 追踪训练和推理输入

调试 Seq2Seq 时记录每步 decoder input、输出 token、mask 和实际终止原因。使用极短样本手工追踪 BOS、目标 token 和 EOS 的位置，再对齐 batch padding。若训练 loss 很好但生成提前结束或一直重复，检查 teacher forcing、EOS 训练样本和推理停止条件。

## 自测

1. 训练时的 teacher forcing 与推理时的解码输入有什么不同？
2. 为什么 decoder 需要 causal mask，而 encoder 通常不需要？
3. EOS 目标被忽略时，模型生成行为可能出现什么问题？

## 参考资料

- [D2L 中文版对应章节](https://zh.d2l.ai/chapter_recurrent-modern/seq2seq.html)
- [PyTorch 官方文档](https://pytorch.org/docs/stable/generated/torch.nn.Transformer.html)
