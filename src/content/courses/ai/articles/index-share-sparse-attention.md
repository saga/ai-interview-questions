# IndexShare：跨层复用稀疏注意力索引

稀疏注意力希望每个 Query 不必读取所有 Key，而是先挑出少量相关位置，再只访问这些位置的 Value。问题在于，挑选位置本身也要计算。如果每一层都重新算 Query-Key 相似度和 Top-K 索引，索引器可能成为新的成本。

## 两阶段理解

可以把稀疏注意力看成两步：轻量索引器先找候选位置，主注意力再对候选位置计算权重并读取 Value。索引器回答“看哪里”，注意力计算回答“读多少”。

IndexShare 的思路是让一组相邻 Transformer 层共享轻量索引结果：在组首层计算 Query-Key 匹配和 Top-K 位置，后续层复用这些索引，减少重复索引器计算。

## 共享索引的前提与代价

相邻层的注意力区域需要足够相似。若层间关注位置差别很大，复用索引就可能漏掉后续层需要的 Token。应检查层间 Top-K 集合重合度和最终任务质量。

IndexShare 只减少索引器计算，不会自动减少 KV Cache 的物理容量；主注意力仍然要读取选中的 K/V。

## 自测

1. 稀疏注意力为什么还需要索引器？
2. IndexShare 如何减少跨层重复工作？
3. 为什么共享索引并不自动减少 KV Cache 体积？

## 参考资料

- [DeepSeek Sparse Attention](https://arxiv.org/abs/2503.14887)
- [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437)
- [FlashAttention](https://arxiv.org/abs/2205.14135)
