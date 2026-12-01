# Key Pair Authentication 与密钥轮换

CI Runner 每天执行 Snowflake 部署。若使用个人密码，自动化运行就与员工生命周期绑定，密码泄露也可能影响个人和生产访问。Key Pair Authentication 使用公私钥对验证客户端身份，适合需要程序化连接的场景，但前提是私钥保护、用户授权和轮换流程都经过治理。

## 认证链路

客户端使用私钥生成签名，Snowflake 根据用户配置的公钥验证身份。认证成功后，用户仍需通过 Role/Grant 获得对象访问权限。因此，Key Pair Authentication 解决的是身份验证，不是 SQL 授权。

如果连接成功但查询被拒绝，应检查当前 Role、Warehouse 使用权、数据库对象 Grant 和会话上下文，而不是扩大密钥权限。

## 服务身份与私钥保护

自动化工作负载应使用独立 Snowflake 用户或受治理的服务身份，不要借用员工个人账号。为身份记录 Owner、用途、调用系统、允许的 Role、运行环境和退役条件。

私钥应存放在企业 Secret Manager 或受控密钥系统中，并限制哪些 Runner、部署身份或运维角色可以读取。不要把私钥提交到 Git、容器镜像、CI 日志或工单。还应限制服务身份只能访问部署所需对象，不应默认授予 ACCOUNTADMIN。

## 安全轮换流程

1. 确认目标用户、当前公钥指纹和所有调用方；
2. 生成新密钥并按 Snowflake 支持的方式注册新公钥；
3. 在测试环境验证新私钥认证和目标 Role；
4. 将新私钥更新到 Secret Manager；
5. 切换生产任务并观察登录与查询结果；
6. 确认旧密钥不再使用后撤销旧公钥；
7. 保存轮换记录和验证证据。

Snowflake 支持的公钥槽位、密钥格式和轮换行为应按当前文档核对。不要在没有确认所有调用方的情况下直接撤销旧密钥。

## 案例：轮换后只有部分流水线失败

开发部署任务成功，夜间数据质量任务却认证失败。可能是两个 Runner 使用了不同 Secret，或某个旧容器仍引用旧密钥。排查时按客户端身份、Secret 版本、登录时间和用户指纹建立映射，逐一迁移，不能仅凭一个任务成功就宣布轮换完成。

## 泄露响应与常规轮换不同

如果怀疑私钥泄露，应按安全事件流程立即识别关联用户和调用方、撤销风险公钥、检查登录历史和异常查询，并替换受影响 Secret。常规轮换可以安排双钥匙过渡窗口；泄露响应则要优先切断风险访问，同时评估业务连续性。

## 自测

1. 自动化是否使用独立服务身份？
2. 私钥是否存放在受控 Secret Manager？
3. 新密钥是否先验证再切换，旧密钥是否最终撤销？
4. 是否能从用户和指纹追踪到调用方及责任 Owner？

## 参考资料

- [Key Pair Authentication](https://docs.snowflake.com/en/user-guide/key-pair-auth)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
