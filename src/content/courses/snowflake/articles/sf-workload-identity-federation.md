# Workload Identity Federation 与短期身份

## 为什么云上任务不应长期保存 Snowflake 私钥

部署运行在 AWS、Azure 或 GCP，任务需要连接 Snowflake。传统方式把私钥放在 Secret Manager，再定期轮换。Workload Identity Federation 可以让受信任云工作负载使用云身份换取 Snowflake 认证能力，减少静态密钥管理。

## 身份链路

工作负载先从云平台获得身份声明，再向 Snowflake 建立受信任身份映射。信任配置需要限定云账号、工作负载身份、Issuer/Audience 和目标 Snowflake 用户。不能只因为请求来自某个云账号就允许所有工作负载访问。

## 设计注意事项

为不同应用和环境创建独立身份；限制可用 Role；控制身份声明生命周期；保留撤销和故障切换方案。WIF 解决认证，不自动授予对象权限，也不等于网络访问控制。

## 验收

从指定工作负载发起连接；确认目标用户、Role 和会话上下文；尝试使用其他云身份，验证被拒绝；检查凭证过期和身份撤销后的行为。

## 自测

1. WIF 解决认证链路中的哪一部分？
2. 为什么还需要限定 Issuer、Audience 和具体工作负载身份？
3. WIF 登录成功后，是否自动拥有表 SELECT 权限？

## 参考资料

- [Workload Identity Federation](https://docs.snowflake.com/en/user-guide/workload-identity-federation)
- [Authentication Policies](https://docs.snowflake.com/en/user-guide/authentication-policies)

## 与静态密钥方案比较

静态 Key Pair 适合尚未支持联邦身份的客户端，但需要安全存储和轮换；Workload Identity Federation 减少长期秘密，却依赖云身份声明、信任关系和运行环境配置。迁移时先让单个非生产工作负载使用 WIF，验证令牌受众、身份映射和 Role，再逐步切换生产任务。不要让一个云角色代表所有应用，否则身份粒度仍然过粗。
## 身份映射要精确到工作负载，而不是只信任整个云账号

如果只允许某个 AWS 账号或 Azure 租户中的任意身份换取 Snowflake 身份，实际上仍然把信任范围设得过宽。工作负载身份联邦应限定受信任的 Issuer、Audience、云账户或项目，以及具体的服务身份声明。一个生产 ETL Job 与开发 Notebook 不应因为运行在同一个云账号里，就映射到相同的 Snowflake 用户和权限。

Snowflake 中的联邦身份映射负责把外部身份声明对应到 Snowflake 用户。映射关系应与服务用户、Role 和应用 Owner 一起登记，变更时需要审批和审计。WIF 解决的是认证身份如何建立，不会自动授予 Database、Schema、Warehouse 或 Table 权限。

## 迁移时保留可回滚的认证路径

从静态 Key Pair 迁移到 WIF 时，先选择一个非生产工作负载，确认云端身份声明、Issuer/Audience、Snowflake 用户映射和目标 Role。再用负向测试验证其他云服务、其他环境或错误 Audience 不能冒用该身份。通过后逐步迁移生产任务，并记录哪些任务仍依赖旧密钥。

迁移期间可以短暂保留旧认证方式作为回退，但要有明确期限和撤销条件。若新身份链路故障，不能让团队临时把所有任务切到共享管理员账号。应预先定义故障处理责任和最小权限的应急方式。

## 审计要能回答“哪个工作负载代表谁执行了什么”

如果多个应用共用同一个 Snowflake 用户，Query History 中很难区分真实调用来源。应为不同应用或安全边界使用独立身份，或通过受控会话上下文记录应用标识、部署环境和请求 ID。审计时关联云端工作负载日志与 Snowflake 登录和查询记录，验证身份映射是否符合预期。
