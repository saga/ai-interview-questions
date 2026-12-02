# 集成学习与 Boosting

把几个模型的预测组合起来，为什么可能比单个模型更好？关键不在于模型数量，而在于它们犯错的方式是否足够不同。若所有模型都复制同一种偏差，简单投票不会创造新信息。

## Bagging 和 Boosting 的分工

Bagging 通过不同的数据子样本训练多个模型，再对预测做平均或投票。它主要降低方差，随机森林就是代表：每棵树看到不同样本和特征子集，减少单棵树对训练数据扰动的敏感性。

Boosting 则按顺序训练模型，后一个模型更关注前面模型尚未处理好的部分。AdaBoost 会提高被错分样本的权重，再组合各轮弱学习器；Gradient Boosting 把这个过程解释为沿损失函数负梯度逐步拟合。

## 为什么弱模型也能组合出强模型

决策树桩可能只能略好于随机猜测，但若每轮模型提供不同的纠错信号，组合起来就能形成复杂边界。AdaBoost 的权重更新会增加难样本影响，最终投票按模型表现加权。

不过，难样本并不总是值得更高权重。它们可能是标签噪声、异常值或分布外样本。持续强调这类数据会让模型追逐错误标签。

## 怎么选

表格数据、训练样本有限且希望快速获得强基线时，随机森林和梯度提升树很值得优先尝试。深度学习则更适合高维原始感知输入或端到端表征学习。集成模型会增加推理成本、模型管理和解释复杂度，因此要把上线预算一起考虑。

## 自测

1. Bagging 主要希望降低哪类误差？
2. Boosting 与 Bagging 在模型训练顺序上有什么区别？
3. 为什么 Boosting 可能对标签噪声特别敏感？

## 参考资料

- [A Decision-Theoretic Generalization of On-Line Learning and an Application to Boosting](https://www.sciencedirect.com/science/article/pii/S002200009791504X)
- [Random Forests](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf)
- [Scikit-learn：Ensemble Methods](https://scikit-learn.org/stable/modules/ensemble.html)

## Bagging 和 Boosting 在同一数据上的差别

假设用决策树预测客户是否流失。随机森林训练多棵树，每棵树看到不同样本和特征子集，再对结果投票；它主要降低单棵树对训练数据扰动的敏感性。Gradient Boosting 则按顺序训练树，后一棵树重点拟合当前模型尚未解释好的残差或损失梯度。

如果数据中有错误标签，Boosting 可能不断强调这些难以拟合的样本，使模型花费更多容量追逐噪声。Bagging 对异常样本通常没那么敏感，但若所有树都使用相同泄漏特征，集成也无法解决数据泄漏。

实际选型要比较独立验证集质量、训练耗时、推理延迟和解释成本，不能只按模型数量判断强弱。
