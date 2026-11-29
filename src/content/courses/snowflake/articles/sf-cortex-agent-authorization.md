# Cortex Agent 执行身份与权限继承

## Agent 能查询数据，为什么不能直接认为它遵循了用户权限

Agent 使用 Analyst、Search 和自定义工具时，各工具可能具有不同的执行上下文和授权方式。用户在应用中的身份、Agent 对象权限、工具执行 Role 和底层数据策略需要逐层确认。

## 绘制身份链

至少标明终端用户、应用服务身份、Agent 调用身份、工具执行身份、Snowflake Primary Role 和底层对象权限。若工具使用 Owner's Rights，用户可能通过工具读取 Owner 可访问的数据；这必须由业务 Entitlement 和工具逻辑约束。

## 安全控制

限制 Agent 可用工具；对 Semantic View 和 Search Service 使用最小权限；Row Access Policy/Masking Policy 在实际执行上下文中验证；自定义工具在服务端校验租户、账户和操作权限。不要相信 Prompt 中的“用户只能访问自己的账户”。

## 负向测试

使用不同地区、客户经理和受限 Role 测试相同问题；尝试通过改写 Prompt、工具参数和多轮上下文访问其他客户；检查 Agent 是否泄露错误消息、工具结果或引用内容。

## 自测

1. 为什么 Agent 的权限不能简单等于终端用户的权限？
2. Owner's Rights 工具需要额外设计哪些授权检查？
3. 如何验证模型无法通过多轮提示绕过数据策略？

## 参考资料

- [Cortex Agents Access Control](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-setup)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)

## 多租户与委托调用的负向测试

构建一组测试身份：普通客户、客户经理、跨区域分析员和受限审计员。用同一问题尝试访问不同客户和账户，再通过改写问题、切换工具参数和连续追问验证授权不会漂移。对使用服务 Owner 权限的工具，还要单独测试调用者无权访问的记录是否仍会被返回。
