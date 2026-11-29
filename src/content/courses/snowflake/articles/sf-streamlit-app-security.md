# Streamlit in Snowflake 的应用安全

## 隐藏按钮为什么不是数据访问控制

团队用 Streamlit in Snowflake 构建客户分析应用，前端隐藏了“导出客户信息”按钮，但用户仍可通过底层查询路径读取数据。UI 控件只影响交互，不是安全边界。

## 应用执行上下文

理解应用运行时采用的执行权限、用户身份和对象访问方式。根据应用模型，查询可能以 Owner 或 Caller 相关上下文执行；这会直接影响用户实际能访问哪些数据。必须按当前 Streamlit in Snowflake 模型和应用配置确认，不要假设前端用户身份自动等于 SQL Role。

## 安全设计

应用只调用经过授权的 View/Procedure；底层表仍使用 Role、Row Access Policy 和 Masking Policy；对导出和写入操作设置服务端校验；避免在前端代码中暴露 Secret。将应用权限与业务 Entitlement 结合，而不是只用 UI 判断。

## 验收

使用普通用户、受限用户和管理员分别测试；绕过按钮直接请求底层接口；验证导出文件权限；检查会话身份和 Query History；确保用户不能通过参数篡改访问其他客户数据。

## 自测

1. 为什么隐藏导出按钮不能阻止用户通过其他路径读取数据？
2. 应用执行上下文如何影响底层 SQL 权限？
3. 如何验证应用的 Row Access Policy 对真实用户生效？

## 参考资料

- [Streamlit in Snowflake](https://docs.snowflake.com/en/developer-guide/streamlit/about-streamlit)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)

## 将业务权限放在服务端验证

对于客户账户查询，不应相信浏览器传来的 CUSTOMER_ID 就代表用户有权访问。服务端应从可信身份上下文获取用户和租户，再查询授权关系或使用 Snowflake 行级策略。对下载文件、导出和写入操作也要重复做权限检查。应用 UI 只负责呈现可用操作，真正的访问控制必须在数据和服务执行路径中强制实施。
