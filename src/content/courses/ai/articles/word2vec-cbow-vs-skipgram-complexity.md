# CBOW 与 Skip-gram：Word2Vec 的两种训练方向

Word2Vec 看起来只是一个很小的浅层网络，却改变了很多 NLP 系统对词语的表示方式。它的核心不是深层神经网络，而是利用上下文预测任务，把语义关系压进向量空间。CBOW 和 Skip-gram 的差别，首先是预测方向不同。

## CBOW：用上下文猜中心词

给定一句话“今天 天气 很 好”，若中心词是“天气”，CBOW 把周围窗口中的“今天、很”作为输入，预测中心词。多个上下文词向量通常先做求和或平均，再送入输出层。

## Skip-gram：用中心词猜上下文

Skip-gram 则反过来，用“天气”预测窗口内可能出现的上下文词。一个中心词对应多个训练对，因此在窗口较大时会产生更多预测目标。

两者的选择影响数据利用方式和计算量。CBOW 通常把上下文合成一个向量，训练速度较快；Skip-gram 对每个上下文位置分别预测，常能更好利用稀有词周围的上下文，但训练样本数会增加。

## 输出层为什么昂贵

若直接对整个词表做 Softmax，每个训练样本都要计算与词表中所有词的得分。词表达到数十万时，这会成为主要计算成本。Hierarchical Softmax 和 Negative Sampling 等近似技术，就是为了避免每一步都遍历整个词表。

## 自测

1. CBOW 和 Skip-gram 分别预测什么？
2. 为什么 Skip-gram 在较大窗口下会产生更多训练目标？
3. Word2Vec 为什么需要近似 Softmax 或负采样？

## 参考资料

- [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781)
- [Distributed Representations of Words and Phrases](https://arxiv.org/abs/1310.4546)
