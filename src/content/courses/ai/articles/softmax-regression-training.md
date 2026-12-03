# Softmax 回归与多分类训练

Softmax 回归是多分类问题的线性基线。它先为每个类别计算一个 logit，再把同一条样本的类别分数归一化成概率，最后用交叉熵衡量模型给真实类别分配了多大概率。这里最容易弄错的是类别轴，以及 logits、概率和标签的接口约定。

## logits 到概率

对一条样本的 logits `z₁…zₖ`，Softmax 定义为 `pᵢ = exp(zᵢ)/Σⱼexp(zⱼ)`。类别维度上的概率和为 1。给所有 logits 同时加上同一常数，概率不变；数值实现通常先减去最大 logit，避免指数溢出。

对于 batch 输入，类别轴不一定总是最后一维。PyTorch 的 `CrossEntropyLoss` 通常把类别维放在第 1 维，图像分割输入因此可以是 `(N,C,H,W)`。若把空间维或 batch 维当成类别维，程序可能仍能运行，但损失含义已经错了。

## 为什么交叉熵直接接收 logits

多分类交叉熵可理解为真实类别的负对数概率。框架的 logits 版本会在内部完成稳定的 log-softmax 和负对数似然计算，避免先算概率再取对数带来的数值问题。若把已经 softmax 的概率再次传给 logits 接口，框架会把概率误当作未归一化分数处理。

类别索引标签通常是整数类型，形状是 `(N,)`；one-hot 标签则是 `(N,C)`，二者对应不同接口约定。使用前应确认标签格式、dtype、类别数和类别轴。

## 单标签多分类与多标签分类

商品图片若只属于一个互斥类别，例如“鞋、包、帽子”三选一，可使用 Softmax。若一张图片可能同时含“人物、汽车、道路”，每个标签可以独立成立，通常使用 sigmoid 与多标签损失。两者并不是换一个激活函数那么简单，它们表达了不同的标签假设。

类别极不平衡时，普通平均交叉熵可能被多数类主导。可考虑类别权重、重采样或 focal loss，但必须结合验证指标判断，不能仅凭训练 loss 下降宣称少数类改善。

## 检查分类头

用一条含三个类别的 logits 手算 Softmax，确认概率轴与实现相同；再构造标签类别等于 0 和类别等于 C-1 的边界样本，验证索引没有偏移。评估时除了 overall accuracy，还应查看混淆矩阵和各类别召回率。

## 自测

1. 给所有类别 logits 同时加 5，Softmax 概率会改变吗？
2. 为什么 CrossEntropyLoss 的常用输入是 logits 而不是先算出的概率？
3. 什么样的标签定义更适合 sigmoid 多标签损失？

## 参考资料

- [D2L 中文版对应章节](https://zh.d2l.ai/chapter_linear-networks/softmax-regression.html)
- [PyTorch 官方文档](https://pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html)
