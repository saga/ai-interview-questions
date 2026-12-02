# vLLM 与 SGLang：推理引擎选型与压测

vLLM 和 SGLang 都是面向大模型推理的运行时。它们可以提供 OpenAI 风格接口，但接口长得一样，不代表运行行为完全一样。模型支持、Tokenizer、Chat Template、工具调用解析、结构化输出、量化格式、并行策略和多模态路径，都可能因引擎版本而不同。

选型不应从“哪个项目更火”开始，而应从服务的请求分布和 SLO 开始。

## 先把 workload 说清楚

至少回答这些问题：

- 模型是什么，是否使用量化，模型结构是否包含 MoE、MLA 或多模态模块？
- 输入长度和输出长度分别是什么分布？是否有少量超长文档？
- 请求是短问答、长对话，还是 Agent 多轮工具循环？
- system prompt 和工具定义的重复比例有多高？
- 是否要求 JSON Schema、正则或 grammar 约束？
- 目标是首 token 快、输出 token 稳定，还是离线总吞吐高？
- GPU 型号、数量、节点间网络和部署平台是什么？

例如，面向 Agent 的服务可能有大量重复工具定义和上下文前缀，缓存复用会影响 TTFT；文档摘要服务可能每次输入都不同，缓存收益有限，但长 Prefill 对调度的影响更明显；结构化抽取服务则需要重点验证 grammar backend 和输出合同。

## 两个项目的设计重点

vLLM 的代表性设计包括 PagedAttention、KV block 管理、Continuous Batching、Automatic Prefix Caching，以及多种并行和服务部署能力。它的架构将请求调度、KV Cache 管理和 GPU Worker 执行分层，便于围绕容量、调度和模型执行做工程优化。

SGLang 的代表性设计包括 RadixAttention / Radix Cache、面向结构化语言模型程序的运行时，以及 PD 分离等能力。Radix Cache 让具有公共 token 前缀的请求共享 KV 状态；结构化生成可通过 grammar backend 限制输出形式。它的价值尤其需要结合多轮、重复上下文和 Agent 类请求来评估。

这不是说 vLLM 没有结构化输出或 SGLang 没有分页 KV、连续批处理。两个项目都在快速演进，功能边界不能用一句“谁有、谁没有”概括。应该比较目标版本、目标模型和实际部署配置。

## 设计一组公平的基准测试

对比时必须锁定：

- 模型权重 revision、Tokenizer 和 Chat Template；
- GPU 型号、GPU 数量、驱动、CUDA 和节点拓扑；
- 数据类型、量化方式、Attention Backend 和并行配置；
- 采样参数、最大输入/输出长度和停止条件；
- 请求到达方式、并发阶梯及 prompt 长度分布。

至少准备五类请求：短输入短输出、长输入短输出、短输入长输出、长输入长输出，以及真实混合流量。若 Agent 请求有公共前缀，再分别测试冷缓存和热缓存。

不要用单并发跑一次就宣布某个引擎更快。低并发通常无法暴露排队、KV 容量和调度竞争；只测峰值吞吐，又可能掩盖交互式请求的 P95 延迟。

## 指标如何对应业务体验

| 指标 | 主要反映什么 | 适合回答的问题 |
|---|---|---|
| TTFT | 请求到首 token 的时间 | 用户多久看到第一段响应？ |
| ITL | 相邻流式输出的间隔 | 输出过程是否卡顿？ |
| TPOT | 按请求统计的平均输出 token 时间 | 生成阶段平均有多快？ |
| Throughput | 单位时间处理的 token 或请求量 | 系统总产能如何？ |
| Queue time | 请求等待调度的时间 | 是算得慢还是排队久？ |
| KV usage / preemption | KV 空间压力和抢占 | 并发提升是否正在挤爆缓存？ |
| Error / timeout | 服务稳定性 | 高负载下是否仍可用？ |

注意 ITL 和 TPOT 不是完全相同的统计口径。一个是相邻流式输出之间的间隔，一个通常按请求计算平均输出 token 时间。比较数据时必须确认工具的定义和采样方式。

## 用结果解释差异，而不是只给排名

假设 SGLang 在热缓存 Agent 请求中 TTFT 更低，下一步应检查公共前缀命中 token 数、Prefill 时间和缓存占用；不能直接写成“SGLang 一定更快”。

假设 vLLM 在长输入混合流量下 TPOT 更稳定，应检查 Chunked Prefill、Decode 调度、KV 使用率和抢占情况；不能只归因于某一个参数。

假设某引擎吞吐更高，但 P95 TPOT 超出交互式应用的目标，那么它对离线批处理可能是好选择，对实时对话却未必合适。选型结果必须写明 workload、硬件、版本、SLO 和限制。

## 上线前还要验证接口行为

即使两个引擎都提供 OpenAI 兼容 API，也要用真实应用测试：

- 工具调用的 name、arguments、停止条件和多轮工具循环；
- JSON Schema 或 grammar 约束的字段、枚举、空值和异常处理；
- 流式响应、客户端取消、超时、重试和断连恢复；
- 长上下文、特殊 token、多模态输入及模型特有功能；
- 模型升级后输出质量、格式和安全策略是否变化。

推理引擎是应用运行时的一部分，不只是一个可以随意替换的 HTTP endpoint。

## 一份可复现的选型记录

每次测试保存引擎与模型版本、GPU 型号和数量、驱动/CUDA、量化、并行配置、输入/输出长度分布、并发阶梯、缓存冷热状态、采样参数和完整指标。结论写清适用负载、观察到的瓶颈、选择理由和未覆盖的风险。

选型不是给引擎排一个永久名次，而是在当前模型、硬件、请求分布和 SLO 下作出可复现的工程判断。

## 自测

1. 为什么 OpenAI 兼容接口不足以证明两个推理引擎可以无差别替换？
2. 为什么 Agent workload 应同时测冷缓存和热缓存？
3. 某引擎吞吐更高但 TPOT P95 更差，如何根据业务类型判断是否适合？
4. 如果两个引擎的 TTFT 差异很大，应该进一步拆分哪些阶段和指标？


## 参考资料

- [vLLM Documentation](https://docs.vllm.ai/en/stable/)
- [vLLM Architecture Overview](https://docs.vllm.ai/en/stable/design/arch_overview/)
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180)
- [SGLang Documentation](https://docs.sglang.ai/)
- [SGLang: Efficient Execution of Structured Language Model Programs](https://arxiv.org/abs/2312.07104)
- [PD Disaggregation](https://github.com/sgl-project/sglang/blob/main/docs/docs/advanced_features/pd_disaggregation.mdx)
- [vLLM Production Metrics](https://docs.vllm.ai/en/stable/usage/metrics/)
- [SGLang Production Metrics](https://github.com/sgl-project/sglang/blob/main/docs/docs/references/production_metrics.mdx)
