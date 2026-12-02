# LLM 服务系统设计

LLM 服务设计应该从用户体验和业务约束开始，而不是先选一个模型或推理框架。SLO 决定了模型规格、量化等级、批调度、缓存策略和降级链路的可选范围。

## 先写清楚 SLO

至少明确 P50/P95/P99 延迟、并发、输入输出长度分布、错误率、可用性和单请求成本。流式对话还要区分 TTFT 与输出过程的 Token 间隔；批处理则可能更关心总吞吐和单位成本。

## 从 SLO 推算架构

短问答与长文档分析需要不同的上下文容量；高并发场景可能优先选择 KV Cache 效率和调度能力；低延迟场景可能需要小模型路由或专用副本。模型规格、量化、并行方式和缓存都应该在明确负载后比较。

## 降级和过载保护

生产系统必须定义超时、限流、队列上限、熔断和降级路径。降级可以是切换备用模型、缩短上下文、关闭非关键工具或返回静态兜底信息。若没有过载保护，排队会让所有请求一起超时。

## 自测

1. 为什么要先定 SLO 再选模型和推理引擎？
2. 流式交互为什么要区分 TTFT 和输出间隔？
3. 生产系统应预先定义哪些降级与过载保护？

## 参考资料

- [vLLM Production Metrics](https://docs.vllm.ai/en/latest/design/metrics/)
- [Google SRE Book: Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- [DistServe](https://arxiv.org/abs/2401.09670)
