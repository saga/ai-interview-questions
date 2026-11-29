# Cortex Agent 工具设计与职责拆分

## Agent 为什么不应该拥有一个“万能 SQL 工具”

企业 Agent 需要回答客户持仓、检索政策和创建服务工单。若只提供一个可执行任意 SQL 的工具，模型很难理解权限边界、输入约束和副作用，审计也难以判断调用是否合理。

Cortex Agents 可以组合 Cortex Analyst、Cortex Search 和自定义工具。每个工具应有明确职责、输入 Schema、输出契约、权限和失败语义。

## 工具边界

Analyst 负责基于 Semantic View 生成结构化查询；Search 负责从非结构化内容检索证据；自定义工具负责受控业务操作。不要让 Search 承担结构化指标计算，也不要让 Analyst 访问不受约束的原始敏感表。

## 输入与输出契约

工具输入要限制可选参数、时间范围、数据域和调用身份。输出应包含结果、来源、时间戳、状态和错误码。写操作要有幂等键、审批要求和执行结果，不应只返回“成功”。

## 验收

测试正确工具选择、错误工具拒绝、缺少参数时澄清、超时和重复调用。观察工具调用日志，并核对真实 Role 权限。工具描述只是模型提示，不是安全控制；服务端仍需验证参数和身份。

## 自测

1. 为什么一个任意 SQL 工具难以治理？
2. Cortex Analyst、Search 和 Custom Tool 应如何分工？
3. 工具描述中写了“只读”，是否足以阻止写操作？

## 参考资料

- [Cortex Agents](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents)
- [Cortex Agent Tools](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-tools)

## 工具故障时的行为设计

工具超时、权限拒绝、无数据和业务校验失败应返回不同错误类型。Agent 可以对可重试的暂时故障进行有限重试，但不能把权限拒绝改写成“没有数据”，也不能对写操作无限重试。工具输出应明确是否产生副作用、是否可以安全重放，以及需要用户补充什么信息。
