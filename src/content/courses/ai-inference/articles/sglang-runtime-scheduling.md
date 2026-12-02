# SGLang：Runtime、调度与请求执行

从客户端看，SGLang 可以通过 OpenAI 兼容接口接收请求。但请求进入服务后，还要经过协议解析、Tokenization、请求状态创建、调度、模型执行、采样、Detokenization 和流式返回。HTTP 已经接收请求，不代表 GPU 已经开始 Prefill。

运行时通常把请求管理与模型执行拆成不同组件。Scheduler 维护等待和运行中的请求，决定哪些请求进入下一轮 batch，并协调 KV Cache 分配；Worker 执行模型前向计算和采样；Tokenizer/Detokenizer 负责文本与 token 的转换。组件之间的通信、队列积压和 CPU 处理也会进入端到端延迟。

请求到达时间、输入长度和输出结束时间都不同。Continuous Batching 让新请求在合适的执行步骤加入 batch，已完成请求则退出。调度器还要考虑显存容量、Prefill 与 Decode 的资源竞争，以及是否需要抢占或重新排队。

FIFO 可以提供直观的先来先服务，但长 Prefill 可能影响大量短请求；缓存感知策略可能提高 KV 复用，却也可能让没有缓存命中的请求等待更久。不存在脱离 workload 的绝对最优策略。面向交互式应用、离线批处理和 Agent 工具循环，应该分别定义延迟和吞吐目标。

把一次请求拆成排队、Tokenize、Prefill、Decode 和返回阶段。若 TTFT 增长，先看排队与 Prefill；若首 token 正常、后续 token 间隔变长，重点看 Decode、KV 访问、批次竞争和 GPU 通信。若 GPU 利用率低但请求仍慢，还要检查 CPU 调度、Tokenization、网络和客户端消费速度。

## 自测
1. 为什么 HTTP 请求成功进入服务不代表 Prefill 已经开始？
2. 缓存感知调度与 FIFO 各自可能牺牲什么？
3. 首 token 正常但后续 token 变慢，排查重点应放在哪里？

## 把端到端时间拆开

客户端发出请求后，先经过网络和 HTTP 接入，再完成 tokenization 和请求排队；调度器选中请求后执行 Prefill，随后进入逐 token Decode，最后把 token 转回文本并通过流式响应返回。每个阶段都可能有独立的排队和处理时间。把所有耗时统称为“模型推理慢”，会让排查方向失焦。

例如 GPU 利用率不高但 TTFT 很高，可能是请求卡在 CPU tokenization、队列或路由阶段；GPU 忙且 TPOT 高，则要检查 Decode 批次、KV 访问和并行通信。排障时应使用同一请求 ID 关联服务日志、调度指标和客户端时间戳，避免只从 GPU 面板推断整个请求路径。
