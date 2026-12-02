# 句向量模型训练（Sentence Embedding / Bi-Encoder）

句向量模型把整段文本映射成一个固定维度的向量，用于语义搜索、聚类和去重。它与生成式语言模型的目标不同：不必生成完整答案，而要让语义相关的句子在向量空间中靠近。

## Bi-Encoder 结构

查询和文档分别通过编码器，得到向量 q 和 d，再用点积或余弦相似度比较。文档向量可以离线预计算，所以搜索时不必对每个查询—文档对重新运行完整 Transformer。

## 对比学习如何训练

常见训练样本包含一个 Anchor、一个 Positive 和一个或多个 Negative。模型提高 Anchor 与 Positive 的相似度，同时降低与 Negative 的相似度。InfoNCE 一类损失会在 batch 中把其他样本作为负例。

难负例很重要：随机负例可能太容易，模型无需理解细微语义就能分开；但“假负例”也危险，两个不同表述实际可能同样正确。

## Embedding 模型不能只看训练损失

要用真实查询和标注相关文档评估 Recall@k、MRR 和 NDCG。多语言、短查询、长文档、代码和专业术语都要覆盖。模型升级时向量空间会改变，通常需要重建索引。

## 自测

1. Bi-Encoder 为什么适合大规模语义检索？
2. 对比学习中的 Positive 和 Negative 分别起什么作用？
3. 为什么随机负例太容易、假负例又会伤害训练？

## 参考资料

- [Sentence-BERT](https://arxiv.org/abs/1908.10084)
- [SimCSE](https://arxiv.org/abs/2104.08821)
- [Sentence Transformers Documentation](https://www.sbert.net/)
