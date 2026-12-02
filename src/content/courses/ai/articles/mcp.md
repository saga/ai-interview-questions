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
