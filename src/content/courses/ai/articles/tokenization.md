# 分词与 BPE

语言模型并不直接处理完整的词语或字符，而是处理 Token。Token 可以是一个常见词、词的一部分、标点或字节片段。Tokenization 决定了模型看到的序列长度，也影响训练数据覆盖、推理成本和多语言表现。

## BPE 如何形成子词词表

Byte Pair Encoding 从字符或字节序列开始，反复合并语料中频繁出现的相邻片段，直到达到词表大小限制。常见词可能成为一个 Token，罕见词则由多个子词组成。

这种方式兼顾了词表规模和未知词处理能力：即使碰到没见过的专有名词，也通常能拆成已知片段。但不同 Tokenizer 的合并规则不同，同一段文本可能产生不同数量的 Token。

## Token 数量与成本

API 常按输入和输出 Token 计费；推理上下文窗口也以 Token 为单位。中文、日文、代码和带特殊符号文本在不同 Tokenizer 上的切分效率可能差异很大。不能只用字符数估算成本。

## 为什么模型和 Tokenizer 必须一起版本化

模型 embedding 表和输出层都与 Token ID 对应。替换 Tokenizer 会改变 Token ID 的语义映射，不能只换一个分词库而保持模型权重不变。服务部署必须确保 Chat Template、Tokenizer、特殊 Token 与模型权重匹配。

## 自测

1. BPE 为什么能够在词表大小受限时处理未见过的单词？
2. 为什么同样的文本在不同 Tokenizer 下 Token 数可能不同？
3. 为什么模型权重不能随意搭配另一个 Tokenizer 使用？

## 参考资料

- [Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909)
- [SentencePiece](https://arxiv.org/abs/1808.06226)
- [Hugging Face Tokenizers Documentation](https://huggingface.co/docs/tokenizers/)
