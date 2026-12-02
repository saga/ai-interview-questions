# 可解释性（Mechanistic Interpretability）

模型给出一句理由，不代表这句话真实描述了它内部如何计算。可解释性研究希望从输入输出行为、隐藏激活和网络结构中找到可验证的机制。对大模型来说，解释通常是部分的，不能把一张漂亮的可视化当作完整因果说明。

## 行为解释与机制解释

行为解释关注模型在什么输入下会给出什么输出，例如用特征消融或反事实输入观察变化。机制解释则深入模型内部，分析神经元、注意力头或隐藏特征在计算中承担什么作用。

Attention 权重能显示模型读取信息的模式，但不自动等于因果解释。若想验证某个头是否影响任务，需要干预它的输出，再观察目标行为的变化。

## 稀疏自编码器

Transformer 隐藏层中的激活可能是多种特征叠加的混合向量。稀疏自编码器（SAE）尝试用稀疏特征字典重构激活，得到更容易分析的特征方向。研究者检查哪些输入触发某个特征，再通过干预测试它是否真的影响模型行为。

SAE 特征不自动等于人类概念，也可能把多个因素拆分或合并。特征标签需要大量样本和定量验证。

## 安全用途的边界

可解释性可以辅助发现与危险行为相关的激活，但单个特征的存在不能证明模型有某种意图；没有观察到某特征，也不代表行为绝不会发生。安全控制仍需依赖独立测试、权限隔离和运行时监控。

## 自测

1. 行为解释和机制解释关注的问题有何不同？
2. 为什么 Attention 权重不能直接当作因果解释？
3. SAE 特征为什么还需要干预和泛化验证？

## 参考资料

- [Towards Monosemanticity: Decomposing Language Models With Dictionary Learning](https://transformer-circuits.pub/2023/monosemantic-features/index.html)
- [A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html)
- [Towards Automated Circuit Discovery](https://arxiv.org/abs/2304.14997)
