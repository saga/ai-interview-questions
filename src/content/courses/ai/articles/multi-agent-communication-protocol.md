# 多智能体通信协议

多 Agent 系统中的通信不只是把一段自然语言转发给另一个 Agent。系统需要说明消息发给谁、对方负责什么、任务是否完成、是否允许转交，以及失败时如何恢复。

## 消息需要结构

一条任务消息至少应包含任务 ID、发送者、接收者、目标、输入引用、预算、截止时间和期望输出 Schema。接收方应返回状态、结果引用、失败原因或需要补充的信息。

若只传一段自由文本，编排器难以判断任务是否完成，也很难安全重试或审计。

## A2A 与 MCP 不同

MCP 主要解决应用如何连接工具和上下文资源；A2A 类协议关注 Agent 之间如何发现能力、委派任务和交换结果。两者可以组合：一个 Agent 通过 MCP 使用外部工具，再通过 A2A 把子任务交给另一个 Agent。

协议定义通信方式，不会自动解决权限和信任问题。远程 Agent 仍需身份验证、授权、输入验证和审计。

## 生命周期和可靠性

任务可能处于 submitted、working、completed、failed 或 canceled 状态。异步工作需要回调或轮询，并支持幂等任务 ID。服务重启后，编排器应能根据持久化状态恢复，而不是重复执行已经成功的副作用。

## 自测

1. Agent 间结构化消息为什么比自由文本转发更可靠？
2. MCP 和 A2A 分别解决哪一类连接问题？
3. 异步任务为什么需要持久化状态与幂等 ID？

## 参考资料

- [A2A Protocol](https://a2a-protocol.org/latest/)
- [Model Context Protocol](https://modelcontextprotocol.io/specification)
- [Google: A2A Protocol Introduction](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)

## 交接消息应该怎样表达

例如，Research Worker 完成“检查最近一次产品发布”后，不应只返回一段摘要。它应交付任务 ID、搜索范围、命中的公告 URL、公告日期、关键变更、未核实事项和原始证据引用。Orchestrator 才能判断这份结果是否覆盖了子任务，是否还需要第二个来源核验。

异步任务还要区分“消息已送达”和“任务已完成”。Worker 接受任务后可以返回 working 状态，后续再用同一任务 ID 返回结果。编排器收到重复回调时应识别幂等 ID，不能重复汇总或重复触发外部写操作。

协议的价值在于让任务状态可交换、可恢复，不是让 Agent 之间多传几段聊天文本。
