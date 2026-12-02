# 主题建模与 NMF/SVD 对比

当一组文档没有人工主题标签时，我们仍希望知道它们大致在讨论什么。主题模型试图从词项共现中发现潜在主题。NMF 和 SVD/LSI 都能把文档-词项矩阵压缩成低维表示，但它们得到的分解含义并不一样。

## SVD / LSI 的表示

把文档按词项计数形成矩阵 A，SVD 将其分解为 \(U\Sigma V^T\)。保留最大的 k 个奇异值和对应向量，就能得到低秩近似。LSI 用这类表示捕捉词项共现结构，常用于潜在语义检索。

问题是 SVD 的分量允许正负值。一个主题方向可能通过正负权重相互抵消；对人类阅读而言，这不总是容易解释成一组“经常一起出现的词”。

## NMF 的非负组合

NMF 将非负矩阵近似为两个非负矩阵的乘积：

\[
A\approx WH,\qquad W\ge 0,\;H\ge 0
\]

可以把 W 看作文档到主题的权重，把 H 看作主题到词的权重。由于没有负权重抵消，每个文档更像是若干主题的加权组合，每个主题也更容易展示高权重词项。

但 NMF 并不会自动发现人类理解的“真实主题”。主题数量、词项预处理、停止词、矩阵归一化和初始化都会影响结果。不同运行之间的主题顺序也可能改变。

## 一个实用工作流

先用 TF-IDF 或适合语料的非负计数构建矩阵，再选择主题数运行 NMF。查看每个主题的高权重词和代表性文档，识别是否有重复主题或被高频通用词主导。最后请人工抽样检查主题是否可解释，不能只用一个重构误差宣布模型有效。

## 自测

1. NMF 为什么更容易形成非负的主题组合？
2. SVD 的正负权重可能让主题解释遇到什么困难？
3. 为什么主题数和词项预处理会显著改变 NMF 结果？

## 参考资料

- [Learning the Parts of Objects by Non-negative Matrix Factorization](https://www.nature.com/articles/44565)
- [Latent Semantic Analysis](https://www.cs.bham.ac.uk/~pxt/IDA/lsa_ind.pdf)
- [Scikit-learn：NMF and Matrix Factorization](https://scikit-learn.org/stable/modules/decomposition.html#nmf)
