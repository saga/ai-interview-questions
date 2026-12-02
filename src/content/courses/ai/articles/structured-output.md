# 结构化输出与 Schema 约束

让模型“只返回 JSON”是常见需求，但自然语言提示无法可靠保证输出始终符合格式。结构化输出通过 JSON Schema、Grammar 或受约束解码，在生成阶段限制合法 Token 序列，提升机器消费的可靠性。

## 提示约束和解码约束

Prompt 告诉模型期望输出什么；受约束解码则在采样时屏蔽不符合语法的 Token。后者能显著提高语法合法性，但不能证明字段值在业务上真实或有权限。

## Schema 设计也会影响生成

Schema 越复杂，模型要满足的约束越多，可能增加生成成本或导致截断和低质量填充。字段应尽量明确，枚举范围适度，嵌套结构不要过度复杂。对可选字段，明确 null、缺省和空数组的区别。

## 校验、重试与降级

收到结果后仍应在服务端解析并验证 Schema。校验失败可进行有限次数修复或重试；多次失败后应返回结构化错误或人工处理，而不是无限要求模型重写。

## 自测

1. 受约束解码与在 Prompt 中要求 JSON 有何区别？
2. 为什么合法 JSON 不代表业务事实和权限正确？
3. Schema 复杂度增加可能带来哪些问题？

## 参考资料

- [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)
- [Guidance](https://github.com/guidance-ai/guidance)
- [Outlines](https://github.com/dottxt-ai/outlines)

## JSON 合法但业务无效的例子

模型按 Schema 返回 amount=100、currency=JPY，语法和字段类型都合法。但用户订单金额可能是 80 JPY，或者当前用户没有退款权限。JSON Schema 无法判断这些业务条件，必须由服务端查询订单和权限系统。

对严格格式输出，还要处理截断、枚举范围、空值和字段之间的依赖。例如开始日期晚于结束日期，即使两个字段都是有效日期，整体请求仍然无效。服务端应做跨字段校验和业务规则检查。

受约束解码能减少语法错误，却不保证模型填入真实值。评估应分别统计 JSON parse 成功率、Schema 通过率、业务规则通过率和最终任务正确率。
