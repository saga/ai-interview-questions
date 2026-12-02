# 多向量检索与 Late Interaction（ColBERT）

传统双塔检索把一段文档压成一个向量，查询也压成一个向量，再用点积或余弦相似度比较。这样速度快，但压缩过程可能丢掉某些细粒度匹配信息。多向量检索保留多个 Token 或区域向量，让查询词与文档局部表示直接交互。

## 单向量压缩的问题

查询“账户冻结后如何恢复交易”可能需要匹配文档中的“限制解除”“重新启用”等词。单向量把整段文档压成一个向量，可能更关注整体主题，而不是关键短语。

## ColBERT 的 Late Interaction

ColBERT 为查询和文档分别生成 Token 级向量。每个查询 Token 找到文档 Token 中最相似的向量，再把这些最大相似度聚合成整体分数（MaxSim）。这样保留了双塔的独立编码优势，又增加了细粒度 Token 交互。

查询向量可在线编码，文档 Token 向量可预先计算和存储。代价是索引更大、相似度计算更多，实际系统需做压缩和候选剪枝。

## 什么时候值得用

需要匹配细粒度术语、产品型号和上下文短语时，多向量方法可能优于单向量。对海量文档和严格内存预算，要比较索引大小、Recall@k、查询延迟和更新成本。

## 自测

1. 单向量检索为何可能丢失细粒度词项匹配？
2. ColBERT 的 MaxSim 如何进行 Token 级交互？
3. 多向量检索为什么比单向量索引占用更多存储？

## 参考资料

- [ColBERT: Efficient and Effective Passage Search](https://arxiv.org/abs/2004.12832)
- [ColBERTv2](https://arxiv.org/abs/2112.01488)
- [PLAID: An Efficient Engine for Late Interaction Retrieval](https://arxiv.org/abs/2205.09707)
