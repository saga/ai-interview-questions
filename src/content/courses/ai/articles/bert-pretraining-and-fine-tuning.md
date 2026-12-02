# BERT 的双向预训练如何迁移到下游任务

BERT 使用双向 Transformer Encoder 编码输入序列，让每个位置可以结合左右上下文形成表示。预训练阶段通过掩码语言建模（MLM）学习从上下文恢复被遮盖 token；下游任务再在这些表示上添加任务头或进行微调。它的目标与自回归语言模型不同。

## MLM 训练目标

MLM 会选择一部分 token 作为预测目标，并对输入位置进行遮盖或替换，模型根据上下文预测原始 token。训练损失只针对被选中的位置计算，而不是简单地让模型重建每一个输入 token。具体替换策略会影响模型看到的输入分布。

双向上下文指编码器可以利用一个位置左右两侧的可见 token；它不意味着模型可以在自回归生成时自由读取未来答案。BERT 的标准训练目标不是逐 token 的 next-token prediction。

## 预训练表示怎样进入下游任务

句子分类常取 `[CLS]` 对应表示接分类头；token 分类对每个 token 的输出接标签头，例如命名实体识别；问答任务可以预测答案起点和终点。不同任务需要不同的标签对齐和 mask 处理。

微调时通常更新部分或全部预训练参数。学习率过大会破坏原有表示，任务数据过少时还可能过拟合。先冻结 encoder 训练头部、再小学习率解冻，是可以比较的实验方案，不是所有任务的固定步骤。

## 分词和标签对齐

BERT 使用 subword tokenizer，一个原始词可能拆成多个 token。token 分类任务要明确标签分配给首个 subword、所有 subword 还是通过特殊标签规则处理；否则模型预测和原始文本位置无法正确对齐。

padding、attention mask、token type ids（在需要的模型配置中）和特殊标记共同决定输入结构。只看文本字符串而不检查 tokenized batch，常会漏掉序列长度截断和标签偏移问题。

## 区分编码器和生成模型

BERT 可以产出上下文表示，适合分类、检索表示和抽取式任务；标准 BERT encoder 不按自回归方式逐 token 生成文本。将 BERT 与 GPT 类模型比较时，应比较训练目标、注意力可见范围和下游接口，而不是只比较“是否双向”。

## 自测

1. MLM 的 loss 通常针对哪些 token 位置计算？
2. BERT 的双向上下文能力为什么不等于自回归生成能力？
3. tokenizer 把一个词拆成多个 subword 后，序列标注的标签如何保持对齐？

## 参考资料

- [D2L 中文版对应章节](https://zh.d2l.ai/chapter_natural-language-processing-pretraining/bert-pretraining.html)
- [PyTorch 官方文档](https://pytorch.org/docs/stable/hub/index.html)
