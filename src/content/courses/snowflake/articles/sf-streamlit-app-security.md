# Streamlit in Snowflake 的应用安全

团队用 Streamlit in Snowflake 构建客户分析应用，前端隐藏了“导出客户信息”按钮，但用户仍可能通过底层查询路径读取数据。UI 控件只影响交互，不是安全边界。真正的安全控制必须在应用执行上下文、Snowflake 对象权限和服务端业务逻辑中落实。

## 先理解应用执行上下文

需要确认应用运行时采用的执行权限、用户身份和对象访问方式。根据应用模型和配置，查询可能以 Owner 或 Caller 相关上下文执行；这会直接影响用户实际能访问哪些数据。必须按当前 Streamlit in Snowflake 模型和应用配置确认，不要假设前端用户身份自动等于 SQL Role。

应用访问数据时，应明确由谁执行查询、哪个 Role 生效、Row Access Policy 和 Masking Policy 如何应用，以及用户是否能够改变查询参数。

## UI 不承担授权职责

隐藏按钮、禁用菜单或前端过滤都不能阻止用户通过其他路径调用底层功能。对客户账户查询，不应相信浏览器传来的 CUSTOMER_ID 就代表用户有权访问。服务端应从可信身份上下文获取用户和租户，再查询授权关系或使用 Snowflake 行级策略。

导出、下载和写入操作也要重复执行权限检查。不能只在页面加载时检查一次，然后允许后续请求携带任意对象 ID。

## 数据访问设计

应用尽量调用经过授权的 View 或 Procedure；底层表继续使用 Role、Row Access Policy 和 Masking Policy；Secret 不应暴露在前端代码；日志应避免保存不必要的敏感数据。应用权限与业务 Entitlement 要保持一致，不能用一个宽权限 Owner 身份替所有用户访问全部数据。

## 验收方法

使用普通用户、受限用户和管理员分别测试。尝试修改查询参数、直接调用应用动作、访问其他客户数据和导出文件。检查会话身份、Query History 和实际返回结果，确认 Row Access Policy 对真实用户生效。

## 案例：客户经理可以修改账户 ID

应用页面默认显示客户经理负责的账户，但查询参数可由用户修改。若后端直接使用传入账户 ID 查询，用户就可能访问其他客户。应从可信身份上下文解析授权范围，并在查询执行路径中强制验证。

## 场景分析

客户经理页面默认只展示自己负责的账户，但请求参数中的 ACCOUNT_ID 可以在浏览器开发工具中修改。若后端直接用该值查询，用户就可能访问其他客户。应从可信会话身份解析用户和客户 Entitlement，再由服务端或 Row Access Policy 强制限制；同时用不同用户测试页面查询、导出和直接调用应用动作。

## 自测

1. 是否明确应用的执行身份和权限模型？
2. 数据访问范围是否由服务端决定？
3. 导出和写入是否单独验证授权？
4. 是否用不同用户做了负向访问测试？

## 参考资料

- [Streamlit in Snowflake](https://docs.snowflake.com/en/developer-guide/streamlit/about-streamlit)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
