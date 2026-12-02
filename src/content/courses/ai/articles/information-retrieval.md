# 信息检索基础：从倒排索引到语义检索

搜索系统的任务不是“找出包含某个词的文档”这么简单，而是从大量候选中找出对当前问题真正有用的内容。传统信息检索（IR）主要依赖词项匹配和相关性统计；现代语义检索则尝试弥补同义表达和词面不一致的问题。

## 倒排索引如何工作

倒排索引保存“词项 → 出现过该词的文档列表”。查询“退款政策”时，搜索引擎能快速找到包含“退款”和“政策”的文档，而不必扫描整个语料库。索引通常还保存词频、位置和字段信息，以支持短语查询和相关性排序。

BM25 会结合词频、逆文档频率和文档长度归一化，判断文档与查询的词面匹配程度。它对精确术语、产品型号、错误码和专有名词非常有用。

## 为什么还需要语义检索

用户可能搜索“怎么取消订阅”，而文档写的是“终止自动续费”。词面不同，但语义相近。Embedding 模型把查询和文档编码成向量，再按相似度检索，可以补足倒排索引的词面缺口。

语义检索也有盲点：相近主题可能被误判为相关，精确数字、代码和版本号也未必匹配准确。

## 混合检索

混合检索把 BM25 与向量检索的候选合并，再通过 RRF 或学习排序融合。它常适合企业搜索：既保留精确术语匹配，也增加语义召回。但融合权重和候选数量要按真实查询集评估。

## 自测

1. 倒排索引为什么不需要扫描所有文档？
2. BM25 与向量检索分别擅长什么类型的查询？
3. 企业搜索为什么常使用混合检索？

## 参考资料

- [The Probabilistic Relevance Framework: BM25 and Beyond](https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf)
- [Elasticsearch: Similarity and BM25](https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html)
- [BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of IR Models](https://arxiv.org/abs/2104.08663)
