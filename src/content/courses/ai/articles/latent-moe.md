# LatentMoE 低维专家计算

MoE 的专家通常拥有较大的输入和输出投影矩阵。若每个专家都在高维隐藏空间中做完整计算，专家参数和计算量仍然很大。LatentMoE 一类设计尝试先把表示投影到较低维 latent space，再在低维空间执行专家变换，最后投影回原维度。

## 低秩思路

设隐藏维度为 d，latent 维度为 r，且 r 远小于 d。若原本每个专家需要 d×d 级别矩阵，低维瓶颈可以把部分计算缩小到与 d×r 和 r×d 有关的量级。多个专家可以在压缩后的表示上执行各自计算。

这类方法与 MLA（Multi-head Latent Attention）的低秩压缩思想有关，但二者作用位置不同：MLA 主要压缩注意力的 KV 表示，LatentMoE 讨论的是专家计算路径的低维化。

## 低维计算也会丢信息

latent 维度越小，参数和 FLOPs 可能越低，但压缩表示的带宽也越受限制。如果不同专家需要的细节被投影阶段丢掉，专家网络无法恢复。要验证任务质量、路由行为和不同输入分布下的效果。

## 工程评估

比较时同时衡量专家参数量、激活 FLOPs、内存访问、路由开销和通信。即使矩阵规模减小，如果投影和专家调用引入额外 kernel launch 或访存，实际延迟也未必下降。

## 自测

1. LatentMoE 低维化主要希望减少什么成本？
2. 为什么 latent 维度过小可能损失专家表达能力？
3. 参数量或 FLOPs 降低为什么不保证端到端延迟下降？

## 参考资料

- [DeepSeek-V2](https://arxiv.org/abs/2405.04434)
- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685)
- [Outrageously Large Neural Networks](https://arxiv.org/abs/1701.06538)
