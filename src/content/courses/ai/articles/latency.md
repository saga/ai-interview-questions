# 延迟指标：TTFT、TPOT 与端到端响应时间

用户说“模型变慢了”，可能指的是等很久才看到第一个字，也可能是输出过程中每个字之间停顿变长。这两种问题发生在推理的不同阶段，因此要用不同指标定位。

## 三个最常用指标

TTFT（Time To First Token）从请求到达开始，到用户收到第一个输出 Token。它包含排队、输入处理和 Prefill 等成本。

TPOT（Time Per Output Token）通常按请求统计首 Token 之后的平均生成 Token 时间。ITL（Inter-Token Latency）则测量相邻流式输出事件之间的间隔。若一个输出事件可能包含多个 Token，ITL 与 TPOT 不是完全相同的指标。

端到端延迟还取决于输出长度：一个首 Token 很快、但持续生成很久的请求，整体仍可能很慢。

## 诊断时拆分阶段

如果 TTFT 上升，检查输入长度、排队时间、Prefill 时间和前缀缓存命中情况；如果 TPOT 上升，检查 Decode 吞吐、GPU 内存带宽、并发批次、KV Cache 和抢占。若 ITL 抖动明显，还要检查调度是否被长 Prefill 阻塞。

## 不要只看平均值

交互式服务应关注 P50、P95、P99。平均延迟可能掩盖少量用户经历的严重卡顿。还要分开看不同 Prompt 长度和输出长度的请求，否则工作负载构成变化会让指标失去可比性。

## 自测

1. TTFT 和 TPOT 分别主要反映什么阶段？
2. 为什么 ITL 和请求级 TPOT 不一定相同？
3. TTFT 上升而 TPOT 稳定，首先应调查哪些阶段？

## 参考资料

- [vLLM Metrics](https://docs.vllm.ai/en/latest/design/metrics/)
- [DistServe](https://arxiv.org/abs/2401.09670)
- [Sarathi-Serve](https://arxiv.org/abs/2403.02310)
