# 词向量与语义表示

词向量把离散的词或 Token 映射成连续向量，使模型可以计算相似度和组合关系。它是现代语义检索、推荐和语言模型的重要基础，但“向量距离近”不等于两个词在所有语境中都可以互换。

## 静态词向量

Word2Vec、GloVe 等方法为每个词学习一个固定向量。相同词无论出现在什么上下文，向量都相同。这类表示能捕捉词语之间的统计关系，但难以处理多义词。

## 上下文 Embedding

BERT 等上下文模型会根据句子环境生成 Token 表示。“银行”出现在金融文本和河岸描述中，模型可能得到不同向量。Sentence Embedding 则把整段文本映射为固定维度向量，用于相似句检索和语义搜索。

## 相似度怎么用

常见相似度包括点积和余弦相似度。向量归一化后，点积与余弦排序一致；但不同模型的训练目标和归一化方式不同，不能拿一个模型的阈值直接套到另一个模型。

## 自测

1. 静态词向量与上下文 Embedding 的主要差别是什么？
2. 为什么相同词语在不同上下文中应产生不同表示？
3. 不同 Embedding 模型的相似度阈值为什么不能直接复用？

## 参考资料

- [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781)
- [GloVe: Global Vectors for Word Representation](https://aclanthology.org/D14-1162/)
- [Sentence-BERT](https://arxiv.org/abs/1908.10084)
