# 分词与 BPE

语言模型并不直接处理完整词语或字符，而是处理 Token。Token 可以是常见词、词的一部分、标点或字节片段。Tokenization 决定模型看到的序列长度，也影响训练数据覆盖、推理成本和多语言表现。

## BPE 如何形成子词词表

Byte Pair Encoding 从字符或字节序列开始，反复合并语料中频繁出现的相邻片段，直到达到词表大小限制。常见词可能成为一个 Token，罕见词则由多个子词组成。

这种方式兼顾词表规模和未知词处理能力：即使碰到没见过的专有名词，也通常能拆成已知片段。但不同 Tokenizer 的合并规则不同，同一段文本可能产生不同数量的 Token。

## Token 数量与成本

API 常按输入和输出 Token 计费；推理上下文窗口也以 Token 为单位。中文、日文、代码和特殊符号文本在不同 Tokenizer 上的切分效率可能差异很大。不能只用字符数估算成本。

模型的 Embedding 表和输出层都与 Token ID 对应。替换 Tokenizer 会改变 Token ID 的语义映射，不能只换一个分词库而保持模型权重不变。部署必须确保 Chat Template、Tokenizer、特殊 Token 与权重匹配。

## 自测

1. BPE 为什么能够在词表大小受限时处理未见过的单词？
2. 为什么同样的文本在不同 Tokenizer 下 Token 数可能不同？
3. 为什么模型权重不能随意搭配另一个 Tokenizer 使用？

## 参考资料

- [Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909)
- [SentencePiece](https://arxiv.org/abs/1808.06226)
- [Hugging Face Tokenizers](https://huggingface.co/docs/tokenizers/)

## 同一段文本为何会产生不同成本

例如，产品编号“AB-2026-X7”可能被一个 Tokenizer 切成多个子词，也可能因词表包含常见片段而只占少数 Token。中文技术文档中混有英文缩写、代码和数字时，不同词表的切分差异也会很明显。因此按字符数估算 Prompt 成本，只能得到很粗略的上界或下界。

Tokenizer 不仅影响费用，还影响上下文容量和模型训练时看到的序列长度。模型 A 的 8K Token 不一定能容纳和模型 B 同样长度的日文文本。迁移模型时，应该用真实语料测量 Token 分布、长文档截断率和特殊符号处理。

权重、Token ID、Tokenizer 文件和 Chat Template 必须作为同一模型版本发布。若只替换 Tokenizer，Embedding 行号就可能对应完全不同的词片段，模型不可能自动理解新的映射。
