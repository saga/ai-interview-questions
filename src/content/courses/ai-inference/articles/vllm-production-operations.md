# vLLM：生产部署、监控与容量规划

模型能启动，不代表服务能承受目标流量。启动时权重已经加载，但线上每个活动请求还会占用 KV Cache；Prefill、Decode、CUDA Graph、通信缓冲区和运行时临时张量也需要显存。容量规划必须从真实请求分布出发，而不是只看模型参数量。

## 从请求分布估算容量

先收集四类数据：输入 token 长度、输出 token 长度、请求到达速率和并发数。输入长度决定 Prefill 工作量和初始 KV 占用；输出长度决定请求持续时间及 KV 继续增长的幅度；到达速率和服务时间共同决定并发。

平均值通常会掩盖问题。比如大多数请求只有 500 token，但每十个请求就有一个 16K token 的长文档请求。只按平均长度规划，可能低估 KV 峰值，也会低估长请求对其他请求的干扰。应至少按短、中、长请求分桶，单独测量。

## 用压测找容量拐点

固定模型、硬件、量化、Chat Template 和采样参数，准备一组可重复的请求集，覆盖短问答、长输入、长输出和多轮 Agent 请求。先跑低并发建立基线，再逐级提高并发，直到 TTFT/TPOT P95、错误率或排队时间开始超过目标。

每一级都记录：请求到达率、运行/等待数量、KV 使用率、抢占次数、GPU 显存、输入/输出 token 吞吐、TTFT、ITL、TPOT 和端到端延迟。容量拐点通常不是 GPU 利用率达到某个固定百分比，而是某项 SLO 开始恶化且继续增加负载只会扩大排队。

## 读指标时要区分症状

- TTFT 上升、TPOT 稳定：先检查排队、Tokenization、Prefill 和前缀缓存命中。
- TTFT 稳定、TPOT 上升：检查 Decode 批次、KV 访问、GPU 带宽和跨卡通信。
- KV 使用率接近上限且抢占增加：活动请求的 KV 空间不足，重新计算会放大延迟。
- GPU 利用率低但队列很长：检查 CPU Tokenization、API 层、路由、网络和请求是否卡在其他阶段。
- 吞吐提高但 P95 延迟恶化：系统可能在用用户体验换更高利用率，需要重新设定准入和批次预算。

vLLM 暴露 Prometheus 指标，包括运行/等待请求、KV 使用率、前缀缓存查询与命中、TTFT、ITL、TPOT、排队、Prefill/Decode 时间和抢占等。指标名称会随版本变化，仪表盘应按实际部署版本的文档核对。

## 不要把所有问题都归咎于显存

当 KV 空间不足时，可以减少并发或批次 token budget，增加可用 KV 空间，或者通过 TP/PP 分摊权重。但提高 TP 可能增加通信同步；降低并发会降低峰值吞吐；提高显存使用比例也可能挤压其他进程。每个动作都有代价，应通过同一请求集做对照实验。

## 发布与回滚

记录模型权重 revision、Tokenizer、Chat Template、vLLM 版本、CUDA/驱动、Attention Backend、量化方式、并行配置和启动参数。升级后不只测速度，还要验证停止条件、工具调用、结构化输出、流式返回、取消请求和长上下文行为。

回滚条件应由 SLO 和错误率定义，例如 TTFT/TPOT P95 连续越界、抢占持续增加、结构化输出失败率升高。不要等到 OOM 或请求大量超时才触发回滚。

## 自测

1. 为什么只用平均 prompt 长度做容量规划容易低估峰值？
2. TTFT 上升但 TPOT 稳定，排查顺序应如何安排？
3. KV Cache 抢占为什么可能造成延迟恶化的连锁反应？


## 参考资料

- [vLLM Documentation](https://docs.vllm.ai/en/stable/)
- [vLLM Architecture Overview](https://docs.vllm.ai/en/stable/design/arch_overview/)
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180)
- [vLLM Production Metrics](https://docs.vllm.ai/en/stable/usage/metrics/)
