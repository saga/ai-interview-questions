# 模型选型：不要只看公开 Benchmark

模型选型不是给排行榜找第一名，而是找到在目标任务、延迟、显存、并发和成本条件下可用的模型。公开 Benchmark 适合初筛，最终决定应由自建评测集和目标硬件上的实测结果支持。

## 五个维度一起看

Quality、Latency、Memory、Concurrency 和 Cost 缺一不可。大模型可能质量更好，却需要更多 GPU；量化后显存减少，但质量和速度是否改变取决于硬件与 Kernel；小模型并发能力高，但复杂任务可能需要升级路由。

## 按任务难度分层

可以让小模型处理分类、格式化和简单抽取，将复杂推理交给大模型兜底。路由策略需要评估错误分类的代价：简单任务误发大模型只是更贵，复杂任务误发小模型可能直接失败。

## 自建评测集比公开排名更重要

真实请求分布、领域术语、长上下文、工具调用和拒答边界通常不会完整出现在通用 Benchmark。评测集应版本化、去重，并保留独立测试集，避免模型选型过程对同一评测数据过拟合。

## 自测

1. 模型选型的五个主要维度是什么？
2. 为什么小模型加大模型兜底可能优于统一使用旗舰模型？
3. 自建评测集应覆盖哪些公开 Benchmark 不一定覆盖的内容？

## 参考资料

- [HELM: Holistic Evaluation of Language Models](https://arxiv.org/abs/2211.09110)
- [LMSYS Chatbot Arena](https://arxiv.org/abs/2403.04132)
- [vLLM Benchmarking](https://docs.vllm.ai/en/latest/benchmarking/)
