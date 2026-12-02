# 词向量偏移：为什么“国王 - 男人 + 女人”有时成立

Word2Vec 的一个著名现象是，词向量之间的方向可能对应某些关系。例如，国王与王后之间的向量差，有时接近男人与女人之间的向量差。这让人产生一个直觉：向量空间不仅编码词义，也可能编码词语之间的关系。

## 用向量差表达关系

若 vec(w) 表示词 w 的向量，可以构造：

\[
q=\operatorname{vec}(B)-\operatorname{vec}(A)+\operatorname{vec}(C)
\]

再在词表中寻找与 q 余弦相似度最高的词。经典例子是 vec(king)-vec(man)+vec(woman)，检索结果可能接近 queen。

这里并不是模型在内部执行了一个符号代数规则。更合理的理解是：训练语料中的词语共现结构让某些关系在向量空间里表现为近似方向。

## 为什么有时失败

类比依赖词频、语料分布和向量训练目标。词语多义、文化偏见、领域差异和上下文变化都会影响结果。查询中如果不排除 A、B、C 本身，最近邻甚至可能返回输入词，造成看起来“答错”或评价虚高。

向量偏移也不能说明模型真的理解了人类意义上的关系。它说明的是在某个向量空间和评估集合中，某种几何关系可被线性操作近似出来。

## 评估类比任务

应该报告关系类别、覆盖率、词频分布和 OOV 情况；最好分别评估语法关系和语义关系。不要只展示几个成功案例，因为关系类比集合本身可能带有文化和语言偏差。

## 自测

1. 向量关系类比的查询公式是什么？
2. 为什么类比评测需要排除输入词本身？
3. 词向量类比成功能证明模型具备人类意义上的概念理解吗？

## 参考资料

- [Linguistic Regularities in Continuous Space Word Representations](https://arxiv.org/abs/1301.3781)
- [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781)
- [Semantics Derived Automatically from Language Corpora Contain Human-like Biases](https://arxiv.org/abs/1608.07187)
