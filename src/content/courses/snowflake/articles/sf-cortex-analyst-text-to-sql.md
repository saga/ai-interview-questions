# Cortex Analyst Text-to-SQL 的执行边界

## 用户问自然语言问题，为什么不能直接执行生成 SQL

Cortex Analyst 可以把自然语言问题映射到 Semantic View 并生成 SQL，但生产应用仍需要检查身份、权限、查询范围和业务结果。模型生成语句不是授权决策，也不应自动获得任意写权限。

## 请求链路

应用提交用户问题和语义模型上下文；Analyst 识别指标、维度和关系；生成 SQL；执行环境按实际 Role 运行；应用再解释结果。每一步都有独立失败类型：语义歧义、生成错误、权限拒绝、SQL 失败和结果解释错误。

## 安全边界

使用受控 Semantic View 暴露业务所需字段；底层表保留 Row Access/Masking Policy；应用按用户身份执行或通过受控服务授权；限制可执行操作和查询范围。不能把隐藏 SQL 按钮当作安全控制。

## 评测

用 Verified Queries 覆盖常见问题，比较结果正确性而不是只比较 SQL 文本；再使用真实 Role 测试权限。还要测试模糊问题、缺失指标、跨时间粒度和多表 Join。

## 自测

1. Cortex Analyst 生成 SQL 后，为什么仍要通过 Snowflake Role 执行权限检查？
2. SQL 文本不同但结果一致，是否可以认为语义正确？
3. 用户问题缺少币种或时间口径时，应用应如何处理？

## 参考资料

- [Cortex Analyst](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst)
- [Cortex Analyst Evaluations](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst-evaluations)

## 不确定问题的处理

用户只问“最近收益怎么样”，却没有说明投资组合、时间范围、收益口径和币种。可靠应用应请求补充条件，或使用已批准的默认值并明确展示，而不是让模型自行猜测。执行前可展示解释后的指标、筛选条件和数据时间点；对敏感或高成本查询，还可以设置结果行数、时间跨度和执行预算限制。
