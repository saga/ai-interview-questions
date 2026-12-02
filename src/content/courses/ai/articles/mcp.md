# MCP 协议

Model Context Protocol（MCP）定义了模型应用如何连接外部工具和上下文资源。它希望把每个应用为每个工具单独编写的集成，变成一套标准化的客户端—服务器协议。

## MCP 暴露什么

MCP Server 可以提供 Tools、Resources 和 Prompts。Tools 代表可执行动作；Resources 提供可读取的数据或上下文；Prompts 提供可复用的提示模板。客户端发现能力后，根据协议调用并接收结果。

## MCP 不替你做授权

协议能够描述工具和参数，但不能替应用决定当前用户是否有权限操作某个资源。Server 仍需验证身份、租户和操作范围；敏感写操作要有幂等与审计；远程 Server 还需保护传输、凭据和出站网络。

## 生命周期与故障处理

客户端通常需要建立连接、协商能力、发现工具、调用工具并处理通知或错误。长连接要考虑重连、超时和版本兼容。工具定义变化时，客户端应刷新能力缓存，避免使用过期 Schema。

## 自测

1. MCP 的 Tools、Resources 和 Prompts 分别解决什么问题？
2. 为什么 MCP 工具描述不能替代业务授权？
3. 客户端和 Server 在长连接场景下需要处理哪些生命周期问题？

## 参考资料

- [Model Context Protocol Specification](https://modelcontextprotocol.io/specification)
- [MCP Architecture](https://modelcontextprotocol.io/docs/learn/architecture)
- [MCP Security Best Practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices)

## 一个 MCP 工具接入过程

假设桌面 Agent 要查询 Jira 工单。客户端先连接 MCP Server 并读取其能力声明，再发现查询工单的 Tool 及参数 Schema。模型选择工具并产生 issue key，客户端把调用交给 Server；Server 使用已配置的凭据访问 Jira，返回工单状态和字段。

MCP 让工具发现和调用方式标准化，但 Jira 的项目权限仍由 Server 端身份决定。不能因为模型提供了某个项目 key，就默认当前用户有权访问。多租户部署还应明确凭据属于用户、服务账号还是组织，并把授权范围限制到必要项目。

协议升级或 Tool Schema 变化时，客户端应重新发现能力并验证兼容性。缓存旧 Schema 可能让模型持续生成已经失效的参数；重连时也要处理超时、重复请求和 Server 不可用。
