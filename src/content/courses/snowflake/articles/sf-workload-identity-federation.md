# Workload Identity Federation 与短期身份

部署运行在 AWS、Azure 或 GCP 的任务需要连接 Snowflake。传统方式通常把 Key Pair 私钥放在 Secret Manager，再安排轮换。Workload Identity Federation（WIF）可以让受信任的云工作负载使用云身份建立 Snowflake 认证，减少长期静态密钥的管理负担。

## 身份链路是什么

工作负载先从云平台获得身份声明，再使用该声明向 Snowflake 建立受信任身份映射。Snowflake 根据配置的信任关系验证 Issuer、Audience 和工作负载身份，并将其映射到相应 Snowflake 用户。

这不是“同一个云账号下所有程序都可以登录”。信任配置应尽可能限定到特定云账户、服务主体、工作负载或身份属性。若只信任一个范围很宽的云角色，身份粒度仍然过粗。

## WIF 解决认证，不解决所有访问控制

WIF 让工作负载能够证明自己是谁，但不自动授予数据库、Schema、表或 Warehouse 权限。认证成功后，仍要通过 Snowflake Role/Grant 控制可以执行什么操作。它也不替代网络策略、查询审计和数据访问治理。

因此，工作负载身份应与岗位职责绑定：一个负责部署的 CI 身份，不应顺便拥有读取全部生产客户数据的权限；一个数据加载任务也不应拥有账户级管理权限。

## 与静态 Key Pair 的取舍

静态 Key Pair 在客户端尚不支持 WIF 时仍可能是合理方案，但需要 Secret Manager、私钥轮换和泄露响应。WIF 减少长期秘密，却增加了云身份声明、Issuer/Audience 和信任关系的配置要求。

迁移时不要一次切换所有任务。先选一个非生产工作负载，验证身份声明、Snowflake 用户映射、Role 和审计记录，再逐步迁移生产作业。

## 案例：同一云账号下的错误工作负载也能登录

安全团队发现，原本只供数据加载服务使用的身份信任配置，也允许同一云账号中的其他工作负载建立连接。问题是信任范围过宽，而不只是 Snowflake Role 配置。应收紧身份声明条件，分离不同应用身份，并使用非授权工作负载验证拒绝行为。

## 验收清单

- 只有指定云工作负载能够建立信任；
- Issuer、Audience 和身份属性符合预期；
- 不同应用和环境使用不同身份；
- 登录后只获得必要 Snowflake Role；
- 身份撤销、工作负载迁移和故障切换有操作流程；
- 登录活动可关联到具体工作负载 Owner。

## 自测

1. 是否明确区分云身份认证和 Snowflake 对象授权？
2. 是否限制到具体工作负载，而非整个云账号？
3. 是否用其他云身份做了负向测试？
4. 是否保留身份撤销和审计路径？

## 参考资料

- [Workload Identity Federation](https://docs.snowflake.com/en/user-guide/workload-identity-federation)
- [Authentication Policies](https://docs.snowflake.com/en/user-guide/authentication-policies)
