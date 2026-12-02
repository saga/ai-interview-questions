# ReAct 多智能体安全治理

ReAct 把推理与行动交替起来：模型先提出下一步，再调用工具，观察结果后继续决策。多 Agent 场景会把这种循环扩展到多个执行主体，因此需要管理任务委派、工具权限和副作用。

## ReAct 轨迹不等于可信审计

模型可以生成 Thought、Action 和 Observation，但 Thought 是模型文本，不应当作系统事实。审计重点应放在实际工具调用、参数、返回结果和外部状态变化上。内部推理不应被误当作已验证证据。

## 多 Agent 权限治理

不同角色应拥有不同工具权限。研究 Agent 可以读取公开网页；数据 Agent 只能查询授权数据集；执行 Agent 才能在批准后写入系统。主 Agent 不应把自己的权限无条件传给子 Agent。

## 对副作用操作设置边界

写入数据库、发送邮件、创建账号或执行 Shell 命令前，应经过服务端授权、参数校验、幂等控制和必要的人类确认。若操作不可逆或影响外部用户，应提高审批等级。

## 自测

1. 为什么 ReAct Thought 不应作为真实执行证据？
2. 多 Agent 系统为什么要按角色划分工具权限？
3. 对不可逆副作用操作需要哪些运行时防护？

## 参考资料

- [ReAct](https://arxiv.org/abs/2210.03629)
- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
