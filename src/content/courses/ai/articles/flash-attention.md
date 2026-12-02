# FlashAttention：减少数据搬运，而不是近似注意力

标准注意力的数学表达式很简单，但直接实现会把大量中间矩阵写入 GPU 显存。序列很长时，注意力分数矩阵本身就可能占据大量内存。FlashAttention 的突破在于把注意力计算设计成 IO-aware 算法，减少 HBM 与片上 SRAM 之间的数据搬运。

## 算法瓶颈不只在 FLOPs

GPU 有高带宽显存和更快但容量更小的片上存储。若程序反复把 Q、K、V 和中间注意力矩阵写回 HBM，即使算术量不变，也可能被内存带宽限制。

FlashAttention 把 Q、K、V 切成块，在片上完成局部矩阵乘法和 online softmax，再累积输出。它避免显式保存完整的 N×N 注意力矩阵，从而减少 HBM 读写。

## 它是否改变注意力数学结果

FlashAttention 属于精确注意力算法，而不是通过稀疏化或低秩近似改变注意力定义。由于浮点运算顺序变化，数值结果可能存在微小差异，但算法目标仍是计算标准 softmax attention。

FlashAttention-2 进一步优化线程块工作分配和 GPU 并行效率。实际是否加速取决于 GPU 架构、头维度、序列长度、数据类型和 kernel 支持。

## 自测

1. FlashAttention 主要优化的是计算量还是数据搬运？
2. 为什么它不需要把完整 N×N 注意力矩阵存入 HBM？
3. FlashAttention 与稀疏注意力在数学目标上有什么不同？

## 参考资料

- [FlashAttention: Fast and Memory-Efficient Exact Attention](https://arxiv.org/abs/2205.14135)
- [FlashAttention-2](https://arxiv.org/abs/2307.08691)
- [FlashAttention GitHub](https://github.com/Dao-AILab/flash-attention)
