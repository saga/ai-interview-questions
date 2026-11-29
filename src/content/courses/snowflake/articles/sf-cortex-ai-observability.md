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
