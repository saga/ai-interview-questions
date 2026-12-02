# 工具调用

模型本身不能直接访问数据库、文件系统或外部 API。工具调用让模型提出一个结构化动作，由宿主运行时决定是否执行，再把真实结果返回给模型。

## 从自然语言到结构化参数

工具通常有名称、描述和参数 Schema。模型根据任务选择工具，并生成参数。例如，查询订单工具可以要求 order_id 为字符串，limit 为范围受限的整数。Schema 能减少参数形状错误，但不能证明参数指向合法资源。

## 调用链需要哪些校验

宿主收到工具调用后，应先验证工具是否存在、参数是否符合 Schema，再做用户身份与资源授权检查。读操作可校验租户和对象范围；写操作还要检查幂等键、状态转换和副作用。

工具返回错误时，应区分可重试、需要澄清和不可恢复失败。不能把所有错误都反馈给模型并允许它无限重试。

## 并行工具调用

互不依赖的读取任务可以并行执行；有先后依赖的写操作应串行或通过事务控制。并行提高速度，但要处理部分失败、超时和结果合并。

## 自测

1. 为什么工具参数 Schema 不能代替授权？
2. 工具失败时应如何区分重试、澄清和终止？
3. 哪些工具调用可以并行，哪些必须串行？

## 参考资料

- [OpenAI: Function Calling](https://platform.openai.com/docs/guides/function-calling)
- [Model Context Protocol Specification](https://modelcontextprotocol.io/specification)
- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/)
