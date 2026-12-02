# 神经语言模型的隐藏层：输出层优化后，瓶颈会转移

早期神经语言模型常把上下文词向量拼接起来，经过隐藏层后预测下一个词。词表很大时，输出层的隐藏维度乘词表大小会非常昂贵，因此研究者引入 Hierarchical Softmax 等技术。但消掉输出层的全词表成本后，隐藏层的密集计算就可能成为新的瓶颈。

## 一个简单成本估算

设隐藏层维度为 H，词表大小为 V。普通 Softmax 输出层要计算 H×V 量级的矩阵乘法。若 V 是 100 万、H 是 512，每个样本就要产生约 5.12 亿个乘加量级的输出工作，远超一个简单小网络的其他部分。

Hierarchical Softmax 把输出变成树路径二分类，路径节点数约为对数级。但上下文拼接到隐藏层的矩阵计算仍然存在，而且每个样本都要执行它。

## Word2Vec 为什么能进一步扩展

CBOW 和 Skip-gram 去掉了传统 NNLM 中昂贵的非线性隐藏层，变成输入 embedding 与输出向量之间的较简单计算。Negative Sampling 等策略进一步降低了输出开销。这让模型可以在海量文本上训练词向量。

代价是模型表达能力和预测目标都发生变化。Word2Vec 的目标是学习有用的词表示，并不等同于训练一个具备完整上下文生成能力的现代语言模型。

## 性能工程的通用教训

优化一项显著成本后，瓶颈常会转移。不能因为输出层变便宜，就认为整个训练流程已高效。需要重新 profile 数据加载、embedding lookup、矩阵计算和负采样等步骤。

## 自测

1. 输出 Softmax 的主要成本为什么随词表大小线性增加？
2. Hierarchical Softmax 优化输出后，为什么隐藏层仍可能成为瓶颈？
3. Word2Vec 去掉隐藏层后，训练目标和模型能力有什么变化？

## 参考资料

- [A Neural Probabilistic Language Model](https://www.jmlr.org/papers/v3/bengio03a.html)
- [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781)
- [Distributed Representations of Words and Phrases](https://arxiv.org/abs/1310.4546)

## 输出层优化后，瓶颈怎样转移

假设词表有 100 万个 Token，隐藏维度为 512。普通 Softmax 输出层需要计算约 5.12 亿个隐藏维度与词表类别之间的乘加量级。引入 Hierarchical Softmax 后，输出决策变成沿树路径进行，但上下文嵌入与隐藏层计算仍然存在。

若后续改用 Word2Vec 的浅层结构，隐藏层成本可能降低，训练瓶颈又可能转移到 Embedding Lookup、负采样和数据读取。此时继续优化 Softmax 已经不是主要收益来源。

性能工程应在每次优化后重新 profile：测量前向各阶段时间、内存读写、数据加载和 Kernel 利用率。不要把曾经的瓶颈当成永久瓶颈。
