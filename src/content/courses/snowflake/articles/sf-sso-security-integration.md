# SSO、Security Integration 与身份生命周期

企业启用 SSO 后，员工通常通过统一身份提供方登录 Snowflake。看起来登录入口已经统一，但这并不意味着身份生命周期也自动闭环。员工离职后，IdP 账号可能被禁用，Snowflake 用户、Key Pair、OAuth 集成、程序化令牌或自动化服务账号却可能仍然有效。安全设计必须同时覆盖认证、授权和凭证生命周期。

## SSO 只解决认证入口

Security Integration 用于配置 Snowflake 与外部身份提供方或认证机制之间的信任关系。IdP 验证用户身份，Snowflake 根据映射后的用户和 Role/Grant 判断可以访问哪些对象。

因此要区分三件事：Authentication 判断用户是否通过身份验证；Provisioning 管理 Snowflake 用户是否创建、更新和停用；Authorization 判断用户登录后能否执行特定操作、访问特定数据库对象。

SSO 成功但查询被拒绝，可能是 Role 未授予、默认 Role 不合适、对象权限缺失或会话上下文错误，不应通过关闭 SSO 或授予 ACCOUNTADMIN 来解决。

## 身份生命周期设计

建议将身份流程与企业 HR 或权威身份源关联：

1. 入职：通过受控身份流程创建 Snowflake 用户，分配岗位 Role，并设置默认 Role 和 Warehouse；
2. 调岗：比较旧岗位与新岗位权限，撤销不再需要的 Role，再授予新职责权限；
3. 离职：禁用用户、处理活动会话、撤销适用的认证凭证，并检查用户拥有的对象和任务；
4. 定期复核：检查长期未使用用户、过宽 Role、无人认领的服务账号和过期凭证。

SCIM 可以支持用户和组的自动化配置，但必须明确同步范围、属性映射、组到 Role 的映射和失败处理。SCIM 同步成功也不能替代权限复核。

## 别遗漏非交互式身份

人类用户通常通过 SSO 登录，但应用和自动化作业可能使用 Key Pair、OAuth 或其他受支持的程序化认证方式。员工离职不应导致生产任务突然失效，因此服务账号必须有独立 Owner、用途、调用系统、凭证存储和轮换计划。

反过来，不能因为自动化任务依赖某个员工账号，就长期保留该员工的个人身份。应将任务迁移到受治理的服务身份，并验证权限范围和审计归属。

## 案例：员工离职后仍能通过程序化凭证访问

IdP 已禁用员工账号，但安全审计发现仍有来自自动化客户端的 Snowflake 登录。调查时应核对认证方式、用户登录历史、Key Pair 或 OAuth 配置、客户端来源和凭证所有者。若凭证属于个人用户，需识别依赖该凭证的作业，安排受控迁移，再撤销旧凭证。直接删除用户可能导致生产作业失败；无限期保留又会形成离职访问风险。

## 验收不能只测试登录

至少验证 SSO 正常登录和 MFA 策略；用户被禁用后无法建立新会话；调岗后旧 Role 被撤销、新 Role 按预期生效；SCIM 创建、更新和停用流程；Key Pair、OAuth 和其他程序化认证路径；服务账号所有权、凭证轮换和作业连续性；登录、授权和管理操作的审计记录。

## 场景分析

员工通过企业 IdP 登录 Snowflake，认证成功后却看到无权访问数据。SSO 只建立身份认证链路，不自动授予数据库、Warehouse 或表权限。应检查 IdP 属性映射、Snowflake 用户和默认 Role，再验证 Role Hierarchy 与对象 Grant。离职或岗位变化时，还要确认身份禁用和旧 Role 撤销能够及时生效。

## 自测

1. SSO、用户配置和 Role 授权是否分别设计？
2. 离职流程是否覆盖非交互式凭证？
3. 调岗是否先撤销旧权限？
4. 服务账号是否有独立 Owner 和轮换计划？

## 参考资料

- [Federated Authentication and SSO](https://docs.snowflake.com/en/user-guide/admin-security-fed-auth)
- [SCIM](https://docs.snowflake.com/en/user-guide/scim)
- [Authentication Policies](https://docs.snowflake.com/en/user-guide/authentication-policies)
