# Hierarchical Softmax：用 Huffman 树缩短词表预测路径

语言模型的输出层如果直接对整个词表做 Softmax，每个样本都要给所有词计算分数。词表很大时，这一步可能比隐藏层本身还贵。Hierarchical Softmax 把“选一个词”改成“沿一棵二叉树做一系列二分类”。

## 从词表分类变成路径决策

给每个词分配一片叶子。模型从根节点出发，在每个内部节点预测向左还是向右，直到到达目标词。一个词的概率等于沿路径各次二分类概率的乘积。

平衡二叉树的路径长度约为 \(\log_2 V\)，其中 V 是词表大小；比直接对 V 个类别做完整 Softmax 更便宜。但不是每个词出现频率都一样，常见词和罕见词若走相同长度路径，就没有充分利用语言数据的频率分布。

## Huffman 树如何优化

Huffman 编码把高频词放在更浅的位置、低频词放在更深的位置，最小化按词频加权的平均路径长度。Word2Vec 采用基于词频构建的 Huffman 树，让常见词的输出路径更短。

这并不会让所有词的预测都变成常数时间。极罕见词可能仍需要较长路径，树构造本身也需要统计词频。它优化的是整个训练分布下的平均输出成本。

## 与 Negative Sampling 的区别

Hierarchical Softmax 显式定义了一个归一化的词概率分布；Negative Sampling 把训练转换为区分真实词对和噪声词对的二分类问题。后者在很多表示学习任务中效率很高，但它不是一个完整词表概率的直接替代。

## 自测

1. Hierarchical Softmax 为什么可以把输出复杂度从 O(V) 降到路径长度级别？
2. Huffman 树为什么让高频词位于较浅位置？
3. Negative Sampling 与 Hierarchical Softmax 在概率建模目标上有何区别？

## 参考资料

- [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781)
- [Huffman Coding](https://en.wikipedia.org/wiki/Huffman_coding)
- [Distributed Representations of Words and Phrases](https://arxiv.org/abs/1310.4546)

## Huffman 树如何缩短常见词的预测路径

假设词表只有四个词：A 出现 1000 次，B 出现 500 次，C 出现 20 次，D 出现 10 次。平衡二叉树让所有词都走相近路径；Huffman 树会把 A 和 B 放在较浅叶子，把 C 和 D 放得更深，从而缩短按真实词频加权后的平均路径。

这并不代表每个样本都只需要两次运算。罕见词可能仍需要更长路径，平均收益取决于词频分布。若训练语料领域发生变化，原树的频率结构也可能不再匹配新语料。

Hierarchical Softmax 仍定义归一化概率分布；Negative Sampling 则训练模型区分真实词对与噪声词对，二者不能因为计算都较快就视为相同目标。
