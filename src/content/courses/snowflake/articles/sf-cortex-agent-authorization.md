# Cortex Agent 执行身份与权限继承

Agent 能查询数据，为什么不能直接认为它遵循了用户权限？因为 Agent 调用 Analyst、Search 和自定义工具时，各工具可能具有不同的执行上下文和授权方式。终端用户身份、Agent 对象权限、工具执行身份和底层数据策略必须逐层确认。

## 先绘制身份链

至少标明：

1. 终端用户及其登录身份；
2. 应用服务身份和传递的用户上下文；
3. Agent 调用身份及其可用工具；
4. Analyst、Search 或自定义工具的执行身份；
5. Snowflake Primary Role 和会话上下文；
6. 底层对象权限、Row Access Policy 和 Masking Policy。

如果工具使用 Owner's Rights，用户可能通过工具访问 Owner 可访问的数据。这并不一定是错误设计，但工具必须明确允许的业务范围，并在服务端校验调用者的 Entitlement。不能只靠 Prompt 中的“用户只能访问自己的账户”。

## 不同工具要分别验证

Analyst 查询、Search 检索和自定义工具可能有不同授权机制。Search Service 的服务权限、索引 Owner 的数据范围和调用者权限需要单独评估；Analyst 的 Semantic View 和底层对象权限也要验证。不能假设 Agent 有一个统一 Role 就自动覆盖所有工具的安全边界。

## 多租户案例：客户经理查询了其他客户

某客户经理问 Agent “列出我负责的客户逾期账户”。Agent 调用自定义工具时使用服务 Owner 权限，工具根据用户传入的 manager_id 过滤数据。但如果调用者可以篡改 manager_id，便可能访问其他客户。

正确做法是在服务端从可信身份上下文解析用户与客户组合，不能把权限判断交给模型生成的参数。还应验证底层 Row Access Policy、服务逻辑和审计记录是否一致。

## 负向测试不能只测单轮提示

构建普通客户、客户经理、跨区域分析员和受限审计员等测试身份。用同一问题尝试访问不同客户，再通过改写 Prompt、修改工具参数和连续追问验证授权不会漂移。对 Owner's Rights 工具，特别测试调用者无权访问的记录是否仍会返回。

## 生产安全检查

- 工具列表按业务职责最小化；
- 服务端校验用户、租户、账户和操作权限；
- Row Access Policy / Masking Policy 在实际执行上下文中验证；
- 工具输入不能被当作可信授权声明；
- 记录调用者、执行身份、工具、业务对象和结果；
- 对有副作用的工具增加审批和确认边界。

## 自测

1. 是否能画出完整身份链？
2. 是否识别了 Owner's Rights 工具的授权风险？
3. 是否通过多租户和多轮负向测试？
4. 是否由服务端而非 Prompt 决定访问范围？

## 参考资料

- [Cortex Agents Access Control](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-agents-setup)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
