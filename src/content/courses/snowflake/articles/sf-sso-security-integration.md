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
## 身份接入要同时设计“进来的人”和“长期运行的程序”

员工通过企业 IdP 登录 Snowflake，通常解决的是交互式用户认证。数据管道、BI 网关、部署流水线和应用服务却可能使用 Key Pair、OAuth 或其他程序化认证方式。只把 SSO 接好，不能证明这些长期凭证也纳入了身份治理。

建议把身份分成三类管理：员工身份、外部合作方身份和工作负载身份。员工身份由 HR/IdP 的入转调离事件驱动；合作方身份应有赞助人、合同期限和访问范围；工作负载身份要有系统 Owner、用途、调用环境、凭证保管位置和轮换计划。服务身份不能挂在某位员工名下，否则人员离职或调岗时容易出现无人负责的自动化任务。

## SAML、OAuth 与 SCIM 解决的不是同一件事

SAML 或 OAuth/OIDC 相关配置用于建立认证信任，具体采用哪种方式取决于企业 IdP、客户端和 Snowflake 支持的集成模式。SCIM 则用于自动化用户和组的供应与回收。组同步并不意味着企业角色模型已经设计好：还需要明确 IdP 组如何映射 Snowflake 用户属性和 Role Grant，以及组成员变化后权限何时生效。

实际设计应避免把所有 IdP 组都直接映射成高权限 Snowflake Role。先按岗位职责定义业务 Role，再把身份组映射到这些 Role；敏感数据访问还要单独审批。Role 的继承关系也要审查，不能只看用户直接分配了哪些角色。

## 离职事件的完整验收

以员工离职为例，验收不应止于 IdP 登录失败。还要确认 Snowflake 用户是否按策略禁用、活动会话如何处理、程序化 Token 或 Key Pair 是否撤销、该用户是否拥有对象或 Task、是否有个人身份运行的自动化任务，以及共享凭证是否仍可被其他人使用。对象所有权转移前要确认接手团队和运行影响，不能为了清理账号直接丢失关键对象的管理责任。

建议定期生成身份差异清单：HR/IdP 中已离职但 Snowflake 仍启用的用户、Snowflake 中存在但没有明确 Owner 的服务用户、长期未使用的高权限 Role、未按期轮换的凭证。每项差异都应有处理 Owner 和到期时间。

## 紧急访问不能成为第二套日常登录方式

保留的 Break-glass 账号应有严格的保管、审批、告警和事后复核。它的用途是 IdP 或常规认证链路故障时恢复管理能力，而不是绕过正常访问申请。演练时要验证账号确实可用，也要验证每次使用都会触发通知并留下可审计记录。
