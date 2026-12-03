# 学习率预热、衰减与调度

学习率决定每次参数更新的尺度。固定学习率便于理解，却很难同时满足训练早期的稳定性和后期的精细收敛。学习率调度把训练进度、验证指标或预设阶段映射成一条更新尺度曲线。

## 预热处理训练早期的不稳定

Warmup 在训练开始时从较小学习率逐渐升到目标值。大 batch、随机初始化的深层网络或大型 Transformer 训练中，初始梯度和激活统计尚未稳定，直接使用目标学习率可能造成剧烈更新。预热的作用是平滑进入目标步长，不是后期衰减。

常见衰减策略包括阶梯下降、指数衰减、余弦退火和基于验证指标的 plateau 调度。它们假设的训练过程不同，不能只按曲线好看与否选择。

## scheduler 该按哪个时钟走

有的 scheduler 每个 optimizer step 调用一次，有的按 epoch 更新，还有的依赖验证集指标。若把 step scheduler 放到 epoch 末尾调用，实际日程就会慢很多；把 plateau scheduler 放在训练 batch 内调用，也会把噪声 batch loss 当成验证指标。

梯度累积下，optimizer 真正更新的次数少于 batch 读取次数。以 optimizer step 为单位的日程，应在真实参数更新之后推进。恢复训练时，scheduler 的状态和 step 计数也要加载。

## 训练预算变化后的日程

假设训练从 100 个 epoch 改成 40 个 epoch，却仍沿用旧的 cosine 总步数，学习率可能还没有衰减到预期训练就结束。反过来，训练延长后若曲线已到极小值，也可能需要新的 schedule。总步数、warmup 步数和每 epoch 更新数应一起计算。

使用 ReduceLROnPlateau 时，应监控与最终目标一致的验证指标，并设置合理 patience；不要因为一个 batch 的偶然波动频繁改变学习率。

## 把曲线和训练记录放在一起

记录每次 optimizer step 的 learning rate、global step、epoch 和验证指标。若使用多个 parameter groups，检查每组学习率是否按预期变化。学习率曲线本身不能证明模型学得好，但它能解释更新幅度为何在某个时点改变。

## 自测

1. Warmup 处理的是训练早期的哪类问题？
2. 梯度累积时，按 optimizer step 计数的 scheduler 应在什么时候推进？
3. 总训练步数发生变化，为什么要重新计算余弦衰减日程？

## 参考资料

- [D2L 中文版对应章节](https://zh.d2l.ai/chapter_optimization/lr-scheduler.html)
- [PyTorch 官方文档](https://pytorch.org/docs/stable/optim.html)
