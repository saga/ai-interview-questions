# 把 Joule 与业务 Agent 放进企业控制边界

## 使用场景

采购经理希望用自然语言询问供应商交付异常，并让助手整理采购订单、收货记录和历史沟通。如果后续希望 Agent 自动更新交付日期，系统就从信息辅助进入业务操作，必须考虑身份、对象范围、审批、重复执行和审计。

## 先区分产品职责

Joule 是 SAP 应用中的助手体验，具体能力要按产品、版本、区域、语言和许可核对；Joule for Consultants 面向 SAP 实施和技术知识辅助；Joule Studio 用于构建定制 Agent、应用和工作流；SAP AI Core 与 Generative AI Hub 提供模型访问、运行管理和编排能力。它们不是一个可以互换的“聊天机器人”组件。

## 设计请求到业务对象的路径

一次业务请求应明确调用者、用户身份、目标业务对象、读取范围、允许的工具、执行结果和审计记录。Agent 的工具连接不能绕过调用用户的业务授权；技术连接账号的权限也不能被无限放大。查询和写操作应使用不同的风险策略。

## Grounding 和数据治理

Grounding 需要可信的来源、业务语义、版本信息和权限过滤。模型可以把过时的产品说明或不完整的业务记录总结得很流畅，因此要验证检索来源、文档更新时间、引用证据和业务对象状态。敏感数据需要遵守客户的数据分类、脱敏、保留和区域要求。

## 写操作和审批

建议先从只读问答、状态汇总和草拟操作开始。涉及订单、发票、供应商、付款或主数据更改时，必须验证用户授权、业务规则和审批链。对于重复请求、超时和部分成功，设计幂等键、执行状态和人工恢复路径。高风险操作不能只依靠模型生成的理由直接放行。

## 测试与运营

测试要覆盖正常请求、用户无权访问、数据过期、检索无结果、工具超时、重复调用、部分写入、审批拒绝和服务降级。记录模型/提示版本、工具调用、输入输出摘要、业务对象 ID、审批和结果状态。运营指标不仅看回答满意度，还要看事实正确性、任务完成率、越权拦截和异常恢复。

## 自测

1. Agent 使用服务账号调用 SAP API 时，怎样防止它获得比当前用户更大的业务访问范围？
2. Grounding 命中了旧版本的配置文档，如何发现和阻止错误建议进入实施决策？
3. Agent 建议修改供应商付款条件时，哪些检查和审批必须在写操作前发生？

## 关联知识点

- sap-business-ai
- sap-btp
- sap-authorization
- sap-security-compliance
- sap-integration
- sap-reporting-analytics
- sap-testing

## 参考资料

- [Joule Capabilities Guide](https://help.sap.com/docs/joule/capabilities-guide/transactional-capabilities)
- [What Is Joule Studio?](https://help.sap.com/docs/joule-studio/joule-studio/what-is-joule-studio)
- [Generative AI Hub in SAP AI Core](https://help.sap.com/docs/sap-ai-core/sap-ai-core-service-guide/generative-ai-hub-7db524ee75e74bf8b50c167951fe34a5)