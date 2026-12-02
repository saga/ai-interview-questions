# 激活函数与非线性

如果一个网络只由线性层组成，那么无论堆多少层，整体仍然可以化简成一个线性变换。深层网络之所以能够拟合复杂关系，关键在于层与层之间加入了非线性激活函数。

## 非线性为什么重要

两个线性变换相乘仍然是线性变换：\(W_2(W_1x)=(W_2W_1)x\)。中间即使多出十层，也只是把矩阵乘起来。加入 ReLU、GELU 等非线性后，网络才能组合出分段、弯曲和复杂的决策边界。

ReLU 定义为 \(\max(0,x)\)。它计算简单，正半轴梯度为 1，缓解了 Sigmoid 在大正负输入处的梯度饱和问题。但负半轴梯度为 0，若某个神经元长期落在负区间，可能出现“死亡 ReLU”。

GELU 使用输入值本身的概率权重对其进行平滑门控，常见近似形式与高斯累积分布函数有关。它在 Transformer 中被广泛采用。SiLU/Swish 则用 \(x\sigma(x)\)，在某些网络中提供平滑的非线性。

## FFN 为什么常出现 SwiGLU

现代 Transformer 的前馈网络不一定只是 Linear → GELU → Linear。SwiGLU 用一个分支生成候选激活，另一个分支生成门控，再逐元素相乘。它增加了门控表达能力，但也带来额外参数和计算，需要相应调整隐藏维度。

## 激活函数不是单独的性能开关

选择时要考虑梯度行为、精度、kernel 支持和整体架构。低精度训练中，激活值范围会影响数值稳定；推理时，大量逐元素操作也可能成为内存带宽瓶颈。不能只根据一个小基准里谁更快就替换生产模型。

## 自测

1. 为什么只有线性层的深层网络仍然等价于单层线性变换？
2. ReLU 的“死亡神经元”问题来自哪个区间？
3. SwiGLU 的门控分支改变了普通 FFN 的哪一部分计算？

## 参考资料

- [Deep Learning：Deep Feedforward Networks](https://www.deeplearningbook.org/contents/mlp.html)
- [Gaussian Error Linear Units (GELUs)](https://arxiv.org/abs/1606.08415)
- [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202)
