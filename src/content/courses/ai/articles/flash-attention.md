# FlashAttention：减少数据搬运，而不是近似注意力

标准注意力的数学表达式很简单，但直接实现会把大量中间矩阵写入 GPU 显存。序列很长时，注意力分数矩阵本身就可能占据大量内存。FlashAttention 的突破在于把注意力计算设计成 IO-aware 算法，减少 HBM 与片上 SRAM 之间的数据搬运。

## 算法瓶颈不只在 FLOPs

GPU 有高带宽显存和更快但容量更小的片上存储。若程序反复把 Q、K、V 和中间注意力矩阵写回 HBM，即使算术量不变，也可能被内存带宽限制。

FlashAttention 把 Q、K、V 切成块，在片上完成局部矩阵乘法和 online softmax，再累积输出。它避免显式保存完整的 N×N 注意力矩阵，从而减少 HBM 读写。

## 它是否改变注意力数学结果

FlashAttention 属于精确注意力算法，而不是通过稀疏化或低秩近似改变注意力定义。由于浮点运算顺序变化，数值结果可能有微小差异，但目标仍是计算标准 softmax attention。

实际是否加速取决于 GPU 架构、头维度、序列长度、数据类型和 kernel 支持。

## 自测

1. FlashAttention 主要优化的是计算量还是数据搬运？
2. 为什么它不需要把完整 N×N 注意力矩阵存入 HBM？
3. FlashAttention 与稀疏注意力在数学目标上有什么不同？

## 参考资料

- [FlashAttention](https://arxiv.org/abs/2205.14135)
- [FlashAttention-2](https://arxiv.org/abs/2307.08691)
- [FlashAttention GitHub](https://github.com/Dao-AILab/flash-attention)

## 为什么它在长序列上尤其有价值

标准实现可能生成大小为 N×N 的注意力分数矩阵。序列长度从 4K 增至 16K 时，矩阵元素数量增为 16 倍。即使 GPU 有足够算力，中间矩阵读写也可能成为瓶颈。FlashAttention 将计算分块，在片上完成局部运算和在线归一化，避免把完整矩阵写入显存。

它减少的是内存流量和中间存储，不是把全局注意力改成只看邻居。若算法仍计算所有位置之间的关系，序列维度的二次计算特征仍然存在。

性能评估要使用目标 GPU、头维度、数据类型和序列长度，并同时观察延迟、峰值显存和数值误差。短序列上 Kernel 启动成本可能抵消部分收益。
