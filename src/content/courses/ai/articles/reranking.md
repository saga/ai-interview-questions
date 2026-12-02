# 重排（Reranker）

向量检索通常使用 Bi-Encoder：查询和文档分别编码成向量，再通过 ANN 快速比较。它适合从海量文档中召回候选，但两个向量独立生成，无法在打分时充分交互查询与文档的每个 Token。Reranker 用更强的交互模型对候选重新评分。

## Bi-Encoder 与 Cross-Encoder

Bi-Encoder 可以预先计算文档向量，查询时成本较低，适合大规模召回。Cross-Encoder 把查询和文档拼在一起输入模型，让两者在注意力层中充分交互，相关性判断通常更细，但必须对每个候选单独计算。

因此常见架构是先召回 top 100 或 top 200，再用 Cross-Encoder 重排前几十条，最后挑选少数证据进入上下文。

## 为什么重排可能找回正确顺序

例如，查询是“合同终止后数据保留多久”，初始向量检索可能返回包含“合同”“保留”的文档，但它们未必讨论终止后的期限。Reranker 能更细致比较查询与候选段落的语义关系，把真正包含期限规则的段落排前。

## 重排也有边界

若正确文档根本没进入候选，Reranker 无法凭空找回来；若候选中有大量重复段落，排序也可能被相似内容占据。需要平衡候选数量、重排延迟和最终上下文预算。

## 自测

1. Bi-Encoder 为什么更适合大规模初始召回？
2. Cross-Encoder 为什么通常更适合精排而不是全库搜索？
3. 为什么 Reranker 无法修复召回阶段完全漏掉的证据？

## 参考资料

- [Sentence-BERT](https://arxiv.org/abs/1908.10084)
- [BEIR](https://arxiv.org/abs/2104.08663)
- [BERT: Pre-training of Deep Bidirectional Transformers](https://arxiv.org/abs/1810.04805)
