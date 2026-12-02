# Human-in-the-Loop：把人工确认放在真正需要决策的位置

Human-in-the-Loop（HITL）不是让人逐步批准 Agent 的每一次点击。它的目标是在关键决策和高风险操作上保留人的判断，同时让低风险、可逆的步骤尽量自动完成。

## 哪些操作需要确认

可以按影响、可逆性和外部影响分级。读取公开资料、生成草稿通常风险较低；发送外部邮件、修改客户记录、批准付款或删除资源则可能造成真实副作用。确认门槛应由操作本身决定，而不是由模型对自己有多确定决定。

## 审批不是一句 Yes/No

审批界面应显示目标资源、拟执行动作、关键参数、影响范围、风险提示和证据来源。审批人可以批准、拒绝或要求修改。用户确认必须绑定具体操作版本，不能在参数变化后继续沿用旧批准。

## 把审批纳入状态机

待审批操作应持久化为独立状态，包含任务 ID、操作摘要、参数哈希、创建人、审批人、有效期和最终结果。服务重启后可以恢复待审批状态。超时、撤销和权限变化都应使旧批准失效。

## 失败恢复

审批通过后，执行可能仍然失败。系统要记录执行结果，支持幂等重试和状态核对；不能因为用户已经批准，就假定外部操作必然成功。

## 自测

1. 为什么 HITL 不应要求人批准每一个低风险步骤？
2. 参数改变后为什么旧审批不能继续有效？
3. 审批和执行状态应保存哪些信息以支持崩溃恢复？

## 参考资料

- [Human-in-the-Loop Machine Learning](https://www.manning.com/books/human-in-the-loop-machine-learning)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/)
