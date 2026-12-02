# Prefill 与 Decode

一次 LLM 请求通常分成两个阶段。服务收到 Prompt 后，先处理全部输入 Token，建立注意力状态；之后模型再一个 Token 接一个 Token 地生成输出。前一阶段叫 Prefill，后一阶段叫 Decode。

## Prefill 为什么和 Decode 不一样

Prefill 可以把整个输入序列并行送入模型，矩阵运算规模较大，通常更容易利用 GPU 计算单元。Decode 每轮只为每个活动请求生成一个新 Token，却要读取模型权重，并访问之前 Token 的 KV Cache，因此经常受内存带宽和缓存访问影响。

用户体验上，Prefill 对 TTFT（Time To First Token）影响很大；Decode 则影响输出过程中的 Token 间隔和总生成时间。

## 一个简单例子

某请求输入 20K Token，只输出 100 Token。它主要消耗在 Prefill；另一个请求输入 200 Token，却输出 8K Token，Decode 工作可能更突出。两者不能只用“每秒生成多少 Token”来比较。

## 调度为什么要两头兼顾

长 Prefill 可能抢占正在 Decode 的请求所需资源；Decode 又需要稳定推进，避免输出卡顿。Chunked Prefill 把长输入拆成多个块，让调度器在 Prefill 和 Decode 之间交错安排工作。是否有效取决于目标负载和 SLO。

## 自测

1. Prefill 为什么通常更偏计算密集？
2. Decode 为什么会反复读取权重和历史 KV Cache？
3. 长输入短输出与短输入长输出的资源特征有什么不同？

## 参考资料

- [vLLM Architecture Overview](https://docs.vllm.ai/en/stable/design/arch_overview/)
- [DistServe: Disaggregating Prefill and Decoding](https://arxiv.org/abs/2401.09670)
- [SGLang](https://arxiv.org/abs/2312.07104)

## 两种请求的瓶颈不同

请求 A 输入 24K Token，只输出 80 Token；请求 B 输入 300 Token，却生成 6K Token。A 的主要开销通常集中在 Prefill，B 则需要长时间逐 Token Decode。若服务只用平均输出速度评估，可能看不出 A 的首 Token 延迟很高，也看不出 B 长时间占用 KV Cache。

调度器在长 Prefill 到来时还要考虑正在 Decode 的请求。把 Prefill 分块，能让调度器在处理长输入和推进现有输出之间交错安排工作，但可能增加调度开销。

压测时应把输入长度和输出长度分桶，分别报告 TTFT、TPOT、ITL 和吞吐，不能用一个总平均值掩盖差异。

## 例如：把长 Prefill 插进正在 Decode 的请求

某时刻有 20 个聊天请求正在逐 Token 输出，突然来了一个 40K Token 的长文档分析请求。若调度器一次性处理整个 Prefill，可能暂时挤占 Decode 资源，导致现有用户的 Token 间隔变长。Chunked Prefill 可以把长输入切成多个块，给 Decode 请求留出调度机会。

收益要在目标负载上测量：分块可能改善输出稳定性，但也会引入调度和切分开销。
