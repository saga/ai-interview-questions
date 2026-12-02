# Generalist–Specialist：让大分类器把长尾类别交给专家

类别数量极多时，一个模型同时覆盖所有类别会面临输出维度、数据稀缺和训练成本问题。Generalist–Specialist 的思路是先用通用模型处理全局类别，再把某些相关类别交给专家模型细分。它类似分诊：先判断大方向，再把疑难样本交给对应专科。

## 专家模型为什么更容易学好局部类别

假设有 10 万种商品。通用模型要为所有商品维护输出类别；但某一类商品只有 300 种 SKU，却拥有大量相关样本。为这类商品训练 Specialist，可以缩小输出空间，让有限训练预算集中在局部决策边界上。

一种做法是根据 Generalist 输出的类别混淆关系或协方差，把相关类别分组交给 Specialist。未被某个专家覆盖的类别可合并为一个 Dustbin Class，避免专家输出空间再次变得巨大。

## 过采样会改变类别先验

为了让 Specialist 学好少数类别，训练时可能对专精类别过采样。这样训练集中的类别比例就不同于真实线上分布。若不处理，专家会系统性地高估专精类别的概率。

假设某专家训练时对某类过采样了 r 倍，部署时应根据采样比例修正该类别或 Dustbin 的 logit。常见先验校正会在对数几率空间加上采样比例的对数项；具体加减方向取决于定义的是 oversampling factor 还是目标先验比，不能把公式符号照搬而不检查概率定义。

## Dustbin 也是一个有意义的信号

如果模型对 Dustbin 的置信度很高，说明样本可能不属于专家的专精范围。系统可以据此降低专家结果的权重，或回退到 Generalist。Dustbin 不应被误解成“未知类别自动解决了”，它只是专家边界外的一个聚合出口。

## 部署时要看整条路由链

多一个专家就多一个模型、一次路由和潜在的额外延迟。还要检查专家分组覆盖率、专家之间的类别重叠、校准和回退策略。比较时不能只看专家局部准确率，应该看端到端分类质量和系统成本。

## 自测

1. Specialist 为什么可能比 Generalist 更擅长局部类别？
2. 专家训练时过采样，为什么线上概率会出现先验偏差？
3. Dustbin 高置信度在路由系统中可以提供什么信息？

## 参考资料

- [Generalist: Deciphering the Role of Specialized Models](https://arxiv.org/abs/1807.01734)
- [Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531)
- [Calibration of Modern Neural Networks](https://arxiv.org/abs/1706.04599)
