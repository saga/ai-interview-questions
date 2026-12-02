# PyTorch 性能剖析与优化

PyTorch 代码看起来只是 Python 张量操作，真正执行时却要经过 Dispatcher、算子 Kernel、GPU Launch 和显存读写。优化前应先看 Profiler，确认耗时来自 Python 开销、Kernel Launch、HBM 带宽、GEMM 计算还是同步等待。

## View 操作通常只改元数据

transpose、t、view 等操作在满足条件时只改变 Tensor 的 shape、stride 或 storage offset，不会搬运 HBM 数据，也不需要启动 GPU Kernel。它们本身通常很便宜，但下游算子若要求连续内存，可能触发隐式拷贝。

因此不能看到一次 transpose 就认定 GPU 做了转置；要检查是否出现 copy、contiguous 或额外 Kernel。

## Epilogue 与算子融合

GEMM 完成后经常还要加 Bias、激活或缩放。若每个步骤独立执行，中间结果可能写回 HBM 再被读出。融合 Epilogue 可以在矩阵乘法写回前完成 Bias 或激活，减少一次中间内存往返。

Pointwise 融合则把多个逐元素操作合并，让中间值尽量留在寄存器或 SRAM，同时减少 Kernel Launch。

## torch.compile 的边界

torch.compile 常通过图捕获和跨算子融合减少 Python/Kernel 开销。若一个算子本身已是融合的 GEMM（如 addmm），就未必还有可融合空间。动态 Shape、图断裂和不支持算子可能导致回退或重新编译。

手写 Triton 内核可针对固定形状和访问模式优化，但需承担编译延迟、动态 Shape、数值正确性和维护成本。

## 自测

1. 为什么 transpose/view 在很多情况下不搬运 HBM 数据？
2. GEMM Epilogue 融合如何减少显存读写？
3. torch.compile 和手写 Triton Kernel 在动态 Shape 与维护成本上如何权衡？

## 参考资料

- [PyTorch Profiler](https://docs.pytorch.org/docs/stable/profiler.html)
- [torch.compile Tutorial](https://docs.pytorch.org/tutorials/intermediate/torch_compile_tutorial.html)
- [Triton Tutorials](https://triton-lang.org/main/getting-started/tutorials/)
