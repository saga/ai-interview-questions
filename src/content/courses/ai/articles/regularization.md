# 正则化（L1/L2/Weight Decay）

模型在训练数据上表现很好，不代表它学到的是稳定规律。正则化的目的，是给模型增加一些约束，让它不要为了拟合训练集中的每个细节而变得过于复杂。L1、L2、weight decay、dropout 和早停都是正则化工具，但它们施加约束的方式并不相同。

## 从目标函数看 L1 和 L2

通常训练目标是数据损失 \(L(\theta)\)。L1 正则化增加参数绝对值之和：

\[
L_{total}=L(\theta)+\lambda\sum_i|\theta_i|
\]

它倾向于把一部分参数压到零，因此在某些线性模型中可以形成稀疏解。L2 增加参数平方和：

\[
L_{total}=L(\theta)+\lambda\sum_i\theta_i^2
\]

它更倾向于把大量参数缩小，而不是直接变成零。\(\lambda\) 控制数据拟合与参数约束之间的权衡。

## Weight Decay 和 L2 什么时候不同

在普通 SGD 的某些设置下，L2 惩罚和 weight decay 可以得到等价更新；但在 Adam 这类自适应优化器中，把惩罚项放进梯度后会受到逐参数缩放影响。AdamW 将权重衰减从自适应梯度更新中解耦，因此名字里的“W”不是简单换个写法。

## 正则化不是越强越好

以一个房价模型为例，模型若把每一个装修细节都记住，训练误差可能很低，但换到另一个小区预测就失准。增加约束可减少这种记忆化；但约束太强，模型连面积、地段等主要关系也学不好，训练和验证误差都会偏高。

实践中要在验证集上调节正则强度，并确保验证集不参与最终测试报告。还要注意数据泄露：若先在全量数据上标准化再划分训练集和测试集，测试集统计量就已经泄漏到了训练流程。

## 自测

1. L1 与 L2 对参数分布的典型影响有何区别？
2. 为什么 AdamW 不应被简单理解为 Adam 加一个普通 L2 梯度项？
3. 正则化过强时，训练集和验证集的表现通常会出现什么变化？

## 参考资料

- [Deep Learning：Regularization for Deep Learning](https://www.deeplearningbook.org/contents/regularization.html)
- [Decoupled Weight Decay Regularization](https://arxiv.org/abs/1711.05101)
- [Scikit-learn：Linear Models](https://scikit-learn.org/stable/modules/linear_model.html)
