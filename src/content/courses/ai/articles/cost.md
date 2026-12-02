# 推理成本工程

模型账单通常不只由“用了多少次”决定。输入 Token、输出 Token、上下文长度、缓存命中、模型档位和 GPU 利用率都会影响单请求成本。要降低成本，应先知道钱花在哪里，再调整系统。

## 单请求成本的拆解

托管 API 常按输入和输出 Token 分别计价；自建服务则可以按 GPU 时、设备利用率和部署容量摊销。自建并不天然便宜：低利用率、冗余副本和运维成本都会抬高真实成本。

## 四个主要降本杠杆

首先减少不必要 Token：裁剪重复上下文、缩短工具描述、控制输出长度。其次提高前缀缓存命中，避免重复 Prefill。第三，根据任务难度路由到合适模型。第四，通过动态批处理提高 GPU 利用率，但要检查排队延迟。

## 为什么要先省 Token

长 System Prompt 是隐性成本，Agent 每轮重复发送工具定义和历史记录会持续累积。先优化上下文和输出长度，通常比一开始就换更便宜的模型更容易量化效果，也更不容易牺牲质量。

## 自测

1. 托管 API 与自建推理的单请求成本应如何估算？
2. 为什么输入和输出 Token 要分开统计？
3. 降本时为什么通常先省 Token，再优化缓存和模型路由？

## 参考资料

- [vLLM Metrics](https://docs.vllm.ai/en/latest/design/metrics/)
- [Anthropic: Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556)

## 单次请求为什么会比账单估算贵

假设一个 Agent 每轮输入 8K Token、输出 500 Token，平均调用 12 轮。仅按用户问题长度估算成本，会漏掉系统提示、工具 Schema、历史对话和每轮重新发送的上下文。实际输入 Token 可能远高于用户可见文本。

可以在 Trace 中分别统计 system、user、retrieval、tool result 和 assistant output 的 Token 数，计算每个任务的输入输出成本、缓存命中和模型路由分布。对长任务，还要确认上下文摘要是否真正减少重复内容。

自建推理也要核算闲置 GPU、冗余副本、运维和峰值容量。GPU 利用率低时，即使 Token/s 看起来不错，单位成功任务成本也可能比托管 API 更高。
