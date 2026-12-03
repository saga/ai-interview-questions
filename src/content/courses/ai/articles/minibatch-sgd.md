# 小批量随机梯度下降

小批量随机梯度下降用一部分训练样本估计全数据的梯度。batch size 决定一次更新看多少样本，也影响梯度噪声、设备利用率和显存占用。它不是一个只与速度有关的参数。

## 一次 epoch 包含多少次更新

若训练集有 10,000 个样本，batch size 是 128，且不丢弃最后一个不完整 batch，则一个 epoch 有 79 次更新。epoch 表示完整遍历训练数据一次，step/update 表示执行一次参数更新。梯度累积可以让多个 micro-batch 合并成一次有效更新，但不等于实际一次性处理同等数量样本。

Batch Gradient Descent 使用全数据估计一次梯度；SGD 常指每次一个样本；Mini-batch SGD 介于二者之间。实践中术语有时宽泛使用，应看实现中每次更新实际读取了多少样本。

## batch size 的代价

较大的 batch 通常会提高矩阵运算效率，但需要更多显存，也减少每个 epoch 的更新次数。较小的 batch 产生更高方差的梯度估计，更新更频繁；噪声有时有利于泛化，但不保证更好。

比较 batch size 时，需要固定或明确总训练样本数、训练步数、学习率缩放、梯度累积和数据顺序。只报告 epoch 数，很容易掩盖实际更新次数不同。

## 为什么每个 epoch 要 shuffle

如果样本按类别、时间或来源排序，连续 batch 可能长期只包含某一部分分布。每个 epoch 打乱训练样本有助于形成更均匀的 mini-batch。对于时间序列或状态连续的 RNN，不能盲目打乱时间顺序；shuffle 策略要服从任务的数据依赖。

分布式训练时，还要区分每张卡的 local batch 与所有卡合计的 global batch。学习率、归一化统计和每步梯度同步都与 global batch 有关。

## 让实验可比较

记录 batch size、梯度累积步数、world size、每 epoch 更新数和实际样本总数。若显存不够而增加梯度累积，要确认每个 micro-batch 是否按正确比例缩放 loss，避免把累积步数误当成额外的学习率倍数。

## 自测

1. 10,000 个样本使用 batch size 128 且保留末批，一个 epoch 有多少次更新？
2. 梯度累积与直接扩大 batch 在数值上何时近似、何时不同？
3. 为什么时间序列任务不能不加区分地 shuffle 时间步？

## 参考资料

- [D2L 中文版对应章节](https://zh.d2l.ai/chapter_optimization/minibatch-sgd.html)
- [PyTorch 官方文档](https://pytorch.org/docs/stable/optim.html)
