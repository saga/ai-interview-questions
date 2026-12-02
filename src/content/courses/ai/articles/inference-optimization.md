# 推理优化总览

推理优化不是把每个参数都调到最大，而是先找出请求卡在哪里。长输入、短输出的服务和短输入、长输出的服务，瓶颈可能完全不同。优化前先区分计算、显存带宽、缓存容量和排队问题。

## 先区分 Prefill 与 Decode

Prefill 一次处理整段输入，主要完成每层的矩阵计算和注意力计算；Decode 每轮通常生成一个新 Token，需要读取模型权重和历史 KV Cache。前者常受计算吞吐影响，后者常受内存带宽和 KV 访问影响。

因此，减少权重位宽、压缩 KV Cache、改进 FlashAttention 和批调度，分别解决不同问题。不能把一个优化手段当作所有场景的通用加速器。

## 优化手段如何对应瓶颈

- 权重量化：减少权重存储和读取带宽，是否加速取决于硬件是否有高效低精度 kernel。
- KV Cache 压缩：提高长上下文并发容量，但可能引入精度损失。
- Prefix Cache：重复前缀可跳过部分 Prefill，命中依赖 Token 前缀一致。
- Continuous Batching：提高 GPU 忙碌程度，同时要控制排队和尾延迟。
- Speculative Decoding：用小模型或预测头提出候选 Token，再由目标模型验证，降低部分 Decode 串行步骤。

## 别忘了成本转移

瓶颈会随优化改变。量化后可能由权重带宽转为 KV Cache；加大批次可能提高吞吐却增加 TTFT；缓存命中率提高后，热点前缀可能把显存占满。每次优化都要重新测量。

## 自测

1. Prefill 与 Decode 分别通常受什么资源限制？
2. 为什么权重量化和 KV Cache 量化解决的是不同问题？
3. 批次扩大后吞吐提高，为什么 P95 延迟仍可能变差？

## 参考资料

- [Efficient Memory Management with PagedAttention](https://arxiv.org/abs/2309.06180)
- [FlashAttention](https://arxiv.org/abs/2205.14135)
- [Speculative Decoding](https://arxiv.org/abs/2211.17192)
- [vLLM Production Metrics](https://docs.vllm.ai/en/latest/design/metrics/)
