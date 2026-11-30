# Cortex AI Observability 与 Trace 诊断

## 用户只说“Agent 回答错了”，工程师应该从哪里开始

Agent 可能理解错问题、选择错工具、传错参数、检索到旧文档或正确执行后解释错误。只保存最终回答，无法判断故障发生在哪个阶段。

## Trace 的价值

AI Observability 能帮助查看 Agent 请求、工具调用和评测事件。应将一次用户请求与 Agent、工具、Query ID、Search Request、数据版本和执行 Role 关联。不同功能的日志开关、保留和权限不同，不能假设所有事件默认完整记录。

## 诊断步骤

先确认用户问题和身份；查看 Agent Trace 的计划和工具选择；检查工具输入输出；定位 SQL Query ID 或 Search 请求；核对数据版本和访问策略；最后判断是模型、语义定义、检索索引还是业务数据问题。

## 数据保护

Trace 可能包含用户输入、检索片段和敏感数据。日志应进行访问控制、脱敏和保留管理。调试便利不能成为长期保存敏感 Prompt 的理由。

## 自测

1. 为什么只保存 Agent 最终回答不足以做根因分析？
2. 工具调用参数错误与检索索引过期分别应查看什么证据？
3. Trace 本身为什么也需要敏感数据治理？

## 参考资料

- [AI Observability](https://docs.snowflake.com/en/user-guide/snowflake-cortex/ai-observability)
- [Monitor Cortex Agent Requests](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-monitor)

## 将 Trace 与业务事件关联

用户报告某个客户风险结果错误时，单独的 Agent Trace 还不够。应关联请求 ID、用户/Role、Semantic View 版本、Search 索引时间、Snowflake Query ID 和业务数据截止时间。这样才能判断错误来自模型计划、工具参数、检索版本、数据转换还是源系统。Trace 访问本身也应受控，避免调试日志成为敏感信息的新副本。
## 把一次 Agent 请求还原成可调查的执行链

用户报告“客户风险等级算错了”，最终答案本身无法告诉工程师错误发生在哪里。应将一次请求关联到 Agent 标识和版本、调用 Role、请求时间、Thread/Run、工具调用、Snowflake Query ID、Search 请求和数据版本。不同能力产生的 Trace、事件和日志可能有不同字段与保留方式，接入时应验证实际能采集到什么，而不是假设每一步都自动完整记录。

排查时先复现用户问题，确认输入和预期业务结果；再查看 Agent 的工具选择和参数；随后检查 Analyst 生成的 SQL 或 Search 检索结果；最后回到语义模型、源数据和权限策略。若 SQL 本身正确但数据已过期，修 Prompt 没有意义；若 Search 找到旧政策文档，应该检查索引刷新和文档版本。

## 为不同错误建立不同的证据路径

| 错误表现 | 优先检查 | 常见后续方向 |
| --- | --- | --- |
| 选错工具 | Agent Trace、工具描述、用户意图 | 工具边界、描述冲突、路由评测 |
| 工具参数错误 | Tool Input、Schema、调用上下文 | 参数约束、默认值、身份上下文 |
| Analyst SQL 结果不对 | SQL、Query Profile、Semantic View 版本 | Join 粒度、Metric 定义、过滤条件 |
| Search 找不到新政策 | 文档版本、索引时间、检索请求 | 摄取、Chunk、索引刷新 |
| 结果越权或泄露 | 调用 Role、服务 Owner、对象策略、引用 | RBAC、Search 权限边界、数据隔离 |
| 响应变慢或成本上升 | 工具耗时、Query ID、模型和 Token 使用 | Warehouse、检索规模、重试和编排 |

## Trace 自身也需要数据治理

Trace 可能包含用户问题、检索片段、SQL、工具参数和敏感业务内容。应按岗位限制访问，明确保留期、脱敏策略和导出规则。开发人员需要调试信息，不代表所有支持人员都应读取完整用户输入。对生产问题可保存必要的关联标识和诊断字段，避免日志成为未经治理的第二份业务数据副本。
