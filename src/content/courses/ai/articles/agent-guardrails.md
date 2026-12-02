# Agent 护栏

Agent 护栏不是一段“请遵守规则”的系统提示，而是一组运行时检查，限制模型能访问什么、能执行什么，以及失败时如何停止。模型可能误解指令，也可能受到提示注入影响，因此护栏必须尽量落在模型之外。

## 输入、决策与执行三层

输入层可检查敏感数据、恶意指令和格式异常；决策层可限制工具集合、操作预算和风险等级；执行层必须验证身份、授权、参数和资源边界。高风险写操作还可能需要确认或双人审批。

## 护栏应该默认拒绝越权

工具服务端应按当前身份做授权，不要相信模型提供的 user_id 或 tenant_id。文件系统工具应限制工作目录，数据库工具应使用最小权限账户，网络工具应限制目标域名和出站访问。

## 观察与回退

记录触发了哪条策略、检查了哪些参数、采取了允许/拒绝/升级中的哪种动作。护栏拒绝请求时，要返回可理解的错误或澄清要求；不要让模型通过不断改写参数绕过检查。

## 自测

1. 为什么护栏不能只依赖 System Prompt？
2. 执行层应验证哪些权限和资源边界？
3. 为什么需要记录护栏决策和拒绝原因？

## 参考资料

- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Anthropic: Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
