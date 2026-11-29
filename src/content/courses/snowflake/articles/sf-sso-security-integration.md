# SSO、Security Integration 与身份生命周期

## 员工离职后，为什么还要检查 Snowflake 用户和角色

企业通过 IdP 提供 SSO，员工离职后 IdP 账号被禁用，但 Snowflake 用户、程序化密钥和其他认证方式可能仍存在。SSO 解决登录入口统一，不自动完成 Snowflake 用户、Role Grant 和自动化凭证的全生命周期清理。

## 身份认证与授权分开治理

Security Integration 描述 Snowflake 与外部身份提供方或认证机制的集成。IdP 负责认证用户身份；Snowflake Role/Grant 负责授权访问对象。登录成功不代表可以读取所有数据。

## 生命周期流程

员工入职时通过受控流程创建用户并分配业务 Role；调岗时撤销旧权限并授予新权限；离职时禁用账号、撤销会话与密钥、检查所有权和自动化依赖。服务账号需要独立 Owner、凭证轮换和定期复核。

## 验收

测试正常登录、MFA、用户禁用、Role 变化和紧急访问；检查 SCIM/IdP 同步范围及失败队列；盘点 Key Pair、OAuth、Programmatic Access Token 等其他认证路径。不要只验证 SSO 成功。

## 自测

1. SSO 登录成功为什么不能证明授权正确？
2. 离职流程为什么还要检查 Key Pair 和服务账号？
3. 员工调岗后如何防止旧业务 Role 继续有效？

## 参考资料

- [Federated Authentication and SSO](https://docs.snowflake.com/en/user-guide/admin-security-fed-auth)
- [SCIM](https://docs.snowflake.com/en/user-guide/scim)
- [Authentication Policies](https://docs.snowflake.com/en/user-guide/authentication-policies)