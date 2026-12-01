# Cortex Analyst Text-to-SQL 的执行边界

Cortex Analyst 可以把自然语言问题映射到 Semantic View 并生成 SQL，但生产应用仍需要检查身份、权限、查询范围和业务结果。模型生成语句不是授权决策，也不应自动获得任意写权限。

## 请求链路

应用接收用户问题和可信的会话上下文；Analyst 根据语义模型识别指标、维度和关系；生成 SQL；执行环境按实际 Role 运行；应用再解释查询结果。每一步都有独立失败类型：语义歧义、生成错误、权限拒绝、SQL 失败、数据口径错误和结果解释错误。

## 语义层决定模型能否正确回答

如果用户问“上季度净收入”，Semantic View 必须明确退款、税费、入账日期和币种口径。模型可以选择已定义的 Metric，却不应在每次提问时自行发明财务定义。

Verified Queries 可用于提供经业务确认的查询样例，但要维护其有效性。源表、指标定义或关系变化后，原先通过的样例可能已经失效。

## 安全边界

使用受控 Semantic View 暴露业务所需字段；底层表保留 Row Access Policy 和 Masking Policy；应用按用户身份执行或通过受控服务授权；限制可执行操作和查询范围。隐藏 SQL 按钮、Prompt 指令或 UI 过滤都不能替代后端授权。

SQL 文本不同但结果一致，可能是有效的不同实现；SQL 文本相似也不保证结果正确。评测应比较业务结果、粒度和数据范围，而不是只做字符串比较。

## 不确定问题的处理

用户只问“最近收益怎么样”，却没有说明投资组合、时间范围、收益口径和币种。可靠应用应请求补充条件，或使用已批准的默认值并明确展示，而不是让模型自行猜测。执行前可以展示解释后的指标、筛选条件和数据时间点；对敏感或高成本查询，还可以设置结果行数、时间跨度和执行预算限制。

## 评测和验收

用 Verified Queries 覆盖常见问题，比较结果正确性；再使用真实 Role 测试权限。测试应包括模糊问题、缺失指标、跨时间粒度、多表 Join、无权字段和无结果场景。对高风险数据产品，业务 Owner 应确认指标定义和关键结果。

## 自测

1. Analyst 使用的 Semantic View 是否有业务 Owner？
2. 生成 SQL 是否由正确的 Role 执行？
3. 是否有 Row Access / Masking 的负向测试？
4. 是否在缺少时间、币种和指标口径时请求澄清？
5. 是否比较业务结果而不只是 SQL 文本？

## 参考资料

- [Cortex Analyst](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst)
- [Cortex Analyst Evaluations](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst-evaluations)
