# LoRA 参数高效微调

全量微调要更新模型的大部分参数，显存和优化器状态成本都很高。LoRA（Low-Rank Adaptation）冻结原始权重，只在部分线性层旁增加低秩矩阵，让训练参数量大幅减少。

## 用低秩更新表示权重变化

原始权重 W 不变，训练一个增量：

\[
W'=W+\Delta W,\qquad \Delta W=BA
\]

其中 A 和 B 的秩 r 远小于原矩阵维度。训练时只更新 A、B，推理时可以将增量合并到 W 中，或作为额外分支计算。

## 为什么低秩可以工作

微调任务常只需要让模型在原有能力附近做相对有限的调整。低秩更新提供了一个受限的参数空间，减少训练成本，也便于为不同任务保存多个 Adapter。

但秩 r 不是越小越好。太小可能限制任务表达能力；太大会增加训练参数和推理开销。目标模块也很重要：Attention 的 Q/K/V/O 投影和 MLP 层对不同任务的贡献可能不同。

## 部署中的 Adapter 管理

多个 LoRA Adapter 可以共享同一基础模型，根据租户或任务动态选择。要管理好 Adapter 版本、权限和缓存，避免把不同客户的 Adapter 或请求状态混在一起。若合并权重，还应验证量化和部署格式是否兼容。

## 自测

1. LoRA 如何通过低秩矩阵表示权重增量？
2. 为什么 LoRA 通常能显著减少训练显存？
3. Adapter 秩、目标模块和线上多租户管理分别影响什么？

## 参考资料

- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685)
- [QLoRA](https://arxiv.org/abs/2305.14314)
- [Hugging Face PEFT](https://huggingface.co/docs/peft/)
