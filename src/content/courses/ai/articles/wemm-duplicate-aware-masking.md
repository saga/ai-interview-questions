# Duplicate-Aware Masking：批量对比学习中的假阴性防撞

对比学习常把同一语义的不同表达作为正例，把 batch 中其他样本当作负例。但数据集中可能有重复文档、近重复段落或语义等价样本。若它们被当作负例，模型就会被训练成把本来相似的内容推远，这种情况称为 False Negative。

## 一个简单例子

同一个 FAQ 在两个网站上以不同标题转载。训练 batch 中出现了两份内容几乎一致的文档，但它们对应不同查询或 ID。若普通 in-batch negative 把其中一份视为另一份的负例，模型就收到冲突监督。

## Duplicate-Aware Masking

先利用精确 Hash、MinHash、近重复检测或已知文档关系，识别同一批次中的重复/等价项。计算对比损失时，对这些不该作为负例的 pair 做 mask，避免其出现在分母的负例集合中。

Mask 不意味着所有重复样本都自动变成正例。它只表示当前训练目标不应把它们当作负例；真正的正例仍需明确标注或按可信规则构造。

## 风险与评估

过度 mask 会减少有效负例数量，导致训练信号不足；漏检则保留假负例。需要比较 mask 前后的负例数量、梯度分布、检索召回和下游泛化。

## 自测

1. 对比学习为什么会把同一 batch 的其他样本当作负例？
2. 假负例怎样误导 Embedding 模型？
3. Duplicate-Aware Masking 为什么只排除负例，而不自动把样本变成正例？

## 参考资料

- [Debiased Contrastive Learning](https://arxiv.org/abs/2007.00224)
- [SimCSE](https://arxiv.org/abs/2104.08821)
- [Sentence-BERT](https://arxiv.org/abs/1908.10084)
