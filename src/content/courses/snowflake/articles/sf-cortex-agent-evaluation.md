# Cortex Agent Evaluation 与质量门禁

## Agent 最终答对了，为什么仍可能不可靠

Agent 回答“客户风险评级为高”可能碰巧正确，但它调用了错误工具，使用了过期数据，或访问了不该读取的客户记录。只评估最终文本会掩盖过程错误。

## 按 Goal-Plan-Action 评估

评估应覆盖目标理解、工具选择、工具输入/执行和最终答案。Cortex Agent Evaluation 提供相应系统指标和自定义评测能力，但具体指标支持范围与版本需按当前文档确认。

## 构建测试集

每个样本记录用户问题、预期工具、预期输入/输出、参考答案、适用权限和数据版本。覆盖成功、歧义、缺数据、工具超时、拒绝访问和写操作审批。关键财务问题应单独设门槛，不能被简单问题的平均分掩盖。

## 权限与集成测试分开

批量 Evaluation 不一定完整模拟真实 Session Attribute、RLS、MCP、外部副作用和所有用户身份。必须安排真实 Role 集成测试和安全负向测试。Judge Model 权限失败也可能造成评测异常，需先区分配置错误和真实质量退化。

## 自测

1. 为什么最终答案正确不代表工具选择和权限也正确？
2. Agent Evaluation 与真实 Role 集成测试有什么区别？
3. 如何防止总体评分掩盖财务关键问题回归？

## 参考资料

- [Cortex Agent Evaluations](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-evaluations)
- [Cortex Agents](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents)

## 评测集如何覆盖真实业务风险

除了常见成功问题，还要包含缺少参数、同义表达、跨域问题、权限拒绝、工具超时、旧数据和写操作确认。每个用例记录用户身份、数据版本、预期工具链和允许的答案范围。金融指标要有独立业务验收，不应只依赖 LLM Judge 对文字相似度的评分。
