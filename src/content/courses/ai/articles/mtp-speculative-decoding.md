# MTP 多步投机采样与 KV/Index 共享

自回归模型每次通常只接受一个新 Token。即使 GPU 有大量计算资源，Decode 仍然要按 Token 顺序推进。投机解码的思路是让一个较轻的预测器先提出多个候选 Token，再由目标模型并行验证；若候选被接受，就能一次推进多个 Token。

## MTP 与普通草稿模型

传统 speculative decoding 常用一个小模型提出候选序列，目标大模型验证这些候选。MTP（Multi-Token Prediction）则在训练目标或模型结构中加入多个未来 Token 的预测能力，使模型可以从当前位置预测多个后续 Token。

推理时可利用 MTP 头或相关预测结构生成候选，再由目标模型验证。它的收益取决于候选接受长度：若大多数候选被拒绝，额外预测和验证成本可能抵消收益。

## 验证为什么可以并行

目标模型可以在一次前向中检查多个候选位置，而不必像普通 Decode 那样每次只推进一个 Token。采样策略需要保证接受/拒绝过程与目标分布一致，否则加速会改变生成结果分布。

## KV 与索引共享解决什么

多步预测会在多个候选步骤中反复访问目标模型的上下文表示。KVShare 思路是尽可能复用目标模型已计算的 KV 状态；IndexShare 则让后续步骤复用目标模型得到的稀疏注意力索引，避免每一步重新构造检索位置。

这类共享旨在减少预测路径上的重复工作。它不意味着所有 MTP 步骤可以无代价地跳过目标模型验证，也不意味着 KV Cache 容量需求消失。训练时预测头使用的隐藏状态、推理时的接受路径和目标模型状态必须保持一致，否则可能出现缓存污染或接受率下降。

## 自测

1. Speculative Decoding 为什么可以减少目标模型的串行 Decode 步数？
2. 候选接受长度对端到端收益有什么影响？
3. KVShare 和 IndexShare 分别试图复用哪类目标模型计算结果？

## 参考资料

- [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437)
- [Speculative Decoding](https://arxiv.org/abs/2211.17192)
- [Medusa: Simple LLM Inference Acceleration Framework](https://arxiv.org/abs/2401.10774)
- [EAGLE](https://arxiv.org/abs/2401.15077)
