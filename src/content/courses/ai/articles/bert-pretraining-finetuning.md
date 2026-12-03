# BERT 预训练与下游微调

BERT 和 GPT 都使用 Transformer，但训练目标不同。BERT 通过遮住部分输入 Token，让模型根据左右上下文恢复它们；它学习的是双向上下文表示，不是标准的逐 Token 自回归生成。

## 掩码语言模型使用左右上下文

训练时选取部分 Token 并替换为 MASK 或其他预设形式，让编码器预测原始 Token。由于注意力可以读取当前位置左右两侧上下文，模型可以学习双向表示。输入中不能保留被预测 Token 的原值，否则目标会泄漏。

## 预训练目标和下游任务不同

预训练阶段让模型学习一般语言表示；微调阶段再针对文本分类、序列标注或问答调整任务头。句级分类可能使用 `[CLS]` 表示，序列标注则需要对每个 Token 的表示进行预测，输出粒度不能混淆。

## 微调范围取决于数据与领域差异

目标数据与预训练语料接近且标注少时，可以使用较小学习率和较少更新步数；领域差异大时，可能需要解冻更多层。无论微调范围如何，都需要独立验证集监控过拟合。

## 示例与排查

若输入位置 i 被替换为 MASK，标签应保存原始 Token；未被选中的位置通常不计入掩码预测损失。检查几条训练样本就能发现是否把 MASK 自身误当成目标，或在输入中意外保留原词。

对下游任务检查 tokenizer、special token、attention mask 和标签对齐。分类任务确认每个样本标签与 pooled representation 对应；序列标注则确认 padding Token 不参与损失。

不同 BERT 实现对被选中 Token 的替换策略可能不同，复现实验时要以目标模型的预训练配置为准，不能只凭 MASK 数量推断训练样本。

## 自测

1. BERT 的双向编码与自回归语言模型在训练目标上有什么区别？
2. 为什么预训练与下游微调要分别设计目标和任务头？

## 参考资料

- [D2L 中文版：bert-pretraining](https://github.com/d2l-ai/d2l-zh/blob/master/chapter_natural-language-processing-pretraining/bert-pretraining.md)
- [《动手学深度学习》中文版](https://zh.d2l.ai/)
