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
