# Softmax 与数值稳定

分类模型最后常会输出一组 logits。它们只是未归一化分数：可以为负数，也不需要相加等于 1。Softmax 把这组分数转成概率分布，让模型能够表达“更倾向哪一个类别”，也能与交叉熵这样的概率损失配合。

## 它做了什么

对第 i 个类别：

\[
p_i=\frac{e^{z_i}}{\sum_j e^{z_j}}
\]

分数差距会被指数放大。若两个类别的 logit 分别是 2 和 1，概率约为 0.73 和 0.27；若是 20 和 19，比例仍相同。给所有 logits 同时加上一个常数，Softmax 结果不会改变。

## 为什么计算时要减最大值

指数增长非常快。直接计算 \(e^{1000}\) 会溢出成无穷大，即使最终概率在数学上完全合理。利用平移不变性，可以先令 \(m=\max_i z_i\)，再计算：

\[
p_i=\frac{e^{z_i-m}}{\sum_j e^{z_j-m}}
\]

所有指数的输入都不大于零，数值范围稳定得多。PyTorch 的 Softmax 和 CrossEntropyLoss 内部采用稳定实现；实际训练通常应直接传 logits 给 CrossEntropyLoss，不要先 Softmax 再重复做一次对数计算。

## 温度改变的是分布，不是模型容量

温度 \(T\) 把 logits 除以 T。T 大于 1 时分布变平，模型对非最大类别也分配更多概率；T 小于 1 时分布更尖锐。蒸馏时常用较高温度，让学生看到教师对其他类别的相对判断；生成时则把 temperature 用作采样多样性的控制参数。

温度不能修复坏数据，也不能让错误预测变正确。推理时高温会增加多样性，但可能降低答案稳定性。面向结构化抽取、分类或工具参数生成，通常要结合任务要求设置较低温度并校验输出。

## 自测

1. 为什么给所有 logits 加同一个常数，不会改变 Softmax 概率？
2. 为什么稳定实现要先减去最大 logit？
3. 蒸馏中的高温 Softmax 与生成时提高 temperature，目标有何不同？

## 参考资料

- [PyTorch Softmax](https://pytorch.org/docs/stable/generated/torch.nn.Softmax.html)
- [PyTorch CrossEntropyLoss](https://pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html)
- [Deep Learning：数值计算](https://www.deeplearningbook.org/)

## 一个数值稳定的计算例子

假设分类模型输出 logits 为 [1000, 1001, 999]。直接计算指数会遇到非常大的数，某些浮点类型下可能溢出。先减去最大值 1001，得到 [-1, 0, -2]，再计算指数并归一化，概率就能稳定得到。

减去最大值不会改变概率，因为 Softmax 对所有 logits 同时加上或减去一个常数保持不变。实际训练时，通常把原始 logits 直接传给 CrossEntropyLoss，让框架使用稳定的 LogSoftmax 和 NLL 组合，而不是手工 Softmax 后再取 log。

还要注意温度参数：温度提高会让分布变平，降低会让分布更尖锐。这个参数改变的是概率分配，不会让模型突然获得更多知识。
