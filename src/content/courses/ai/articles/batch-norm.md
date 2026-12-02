# BatchNorm / LayerNorm / RMSNorm

归一化层经常被当作 Transformer 里的一个固定组件，但三者的统计维度不同，带来的训练行为也不同。理解它们，先看一个简单问题：归一化时，究竟要和谁一起计算均值和方差？

## BatchNorm 看的是一批样本

对于图像张量 \([N,C,H,W]\)，BatchNorm 通常对每个通道统计 batch 和空间位置上的均值、方差。训练时使用当前批次统计量，并维护运行均值与方差供推理阶段使用。

这意味着训练和推理的统计来源不同。批次太小、数据分布变化或不同设备上的批次不均匀，都可能让统计量不稳定。BatchNorm 在 CNN 中很常见，因为一个通道可以从多个样本和空间位置获得统计信息。

## LayerNorm 看的是单个样本的特征

LayerNorm 对每个样本的指定特征维度计算均值和方差，不依赖同批次的其他样本。序列长度变化、batch size 改变时，它不需要维护训练期的运行统计量。

Transformer 通常对每个 token 的隐藏维度做 LayerNorm，因此同一个样本中的 token 不会因为 batch 里额外加入了其他请求而改变归一化统计。这对变长序列和动态批处理很重要。

## RMSNorm 少做一件事

RMSNorm 不减去均值，只按均方根缩放：

\[
\operatorname{RMSNorm}(x)=\frac{x}{\sqrt{\operatorname{mean}(x^2)+\epsilon}}\odot g
\]

它省去了中心化步骤，计算更简单。对许多现代 LLM，这种简化在效果和效率之间取得了不错的平衡，但不能据此说所有网络都应该替换成 RMSNorm。

## 选型时注意什么

BatchNorm 的优势依赖批次统计可靠；LayerNorm 更适合样本内归一化；RMSNorm 是更轻量的归一化形式。替换归一化层会改变训练行为，不能只看一次前向的输出是否接近。要用目标 batch、序列长度、精度和训练预算做对照。

## 自测

1. 为什么 BatchNorm 在 batch size 很小时容易遇到统计不稳定？
2. LayerNorm 为什么适合变长序列和动态 batch？
3. RMSNorm 相比 LayerNorm 省略了哪一步？它是否因此在所有任务上更好？

## 参考资料

- [Batch Normalization: Accelerating Deep Network Training](https://arxiv.org/abs/1502.03167)
- [Layer Normalization](https://arxiv.org/abs/1607.06450)
- [Root Mean Square Layer Normalization](https://arxiv.org/abs/1910.07467)

## batch 很小时会发生什么

假设图像分类训练每张 GPU 只能放 2 张图片。BatchNorm 需要从当前 batch 的样本和空间位置估计均值、方差；当样本数很少且图片差异很大时，统计量波动可能明显。训练期使用的批次统计与推理期的运行统计不一致，也会影响输出。

这也是多 GPU 训练会讨论 SyncBatchNorm 的原因：它让多个设备共同计算统计量，但代价是跨卡通信。Transformer 通常更常用 LayerNorm，因为它在每个样本的特征维度上计算，不依赖同批其他样本。

如果把模型从大 batch 训练迁移到小 batch 推理，应检查 running mean/variance 是否正确更新，并用真实部署 batch 验证。
