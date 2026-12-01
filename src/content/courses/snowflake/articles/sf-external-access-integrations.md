# External Access Integration 与出站访问控制

Snowflake 中的 Python Stored Procedure 需要调用企业汇率 API。安全团队提出两个要求：只能访问指定域名，API 凭证必须由平台安全管理。此时需要理解 External Access Integration（EAI）控制的是 Snowflake 处理程序的出站网络访问，而不是用户从外部连接 Snowflake 的入站访问。

## 入站和出站是两条不同的安全边界

Network Policy 主要控制客户端连接 Snowflake 时的网络访问条件。External Access Integration 则为受支持的 UDF 或 Stored Procedure 提供受控的外部网络访问配置。配置了入站 IP 限制，并不会自动限制 Snowflake 代码向公网发起请求。

同样，创建了 EAI 也不意味着所有用户或所有程序都可以任意访问互联网。还需要限制谁能创建、使用和修改相关对象。

## 关键对象如何协作

典型配置由几部分组成：Network Rule 定义允许访问的外部主机或网络目标；Secret 保存 API Token、OAuth 凭证等敏感信息；External Access Integration 关联允许的 Network Rule 和可用 Secret；Handler 在 UDF 或 Procedure 定义中声明使用相应 Integration，并按受支持方式读取 Secret、发起请求。实际支持的规则类型、语言运行时和权限要求会随 Snowflake 当前功能变化，应以官方文档为准。

## 设计时不要只考虑域名白名单

至少还要回答：是否只允许访问固定主机，是否存在重定向到其他域名的情况？API 是否需要认证，凭证由谁创建、保管和轮换？哪些 Role 可以使用 Integration，哪些 Role 可以修改 Network Rule 或 Secret？外部服务超时、限流或不可用时，Procedure 如何返回失败？请求和响应是否包含个人信息、账户信息或受监管数据？日志中哪些字段必须脱敏？

如果只允许域名，却让大量开发者都能读取 Secret，凭证仍可能被滥用。网络白名单和凭证授权必须一起设计。

## 失败处理与调用约束

外部 API 可能返回 429、5xx、超时或业务拒绝。调用代码应设置连接和读取超时，限制重试次数，并使用指数退避等适当策略。对非幂等操作，重试前必须确认服务端是否已经处理请求，避免重复提交。

不要把外部服务调用放在大规模逐行 UDF 中而不做成本评估。若需要批量拉取汇率或参考数据，通常应评估批量拉取、落地后再用 SQL 处理的模式。

## 案例：汇率 API 调用突然失败

某 Procedure 在凭证轮换后返回认证错误。先确认网络连接仍可建立，再检查 Secret 指向的凭证版本、调用 Role 是否有使用权限、Integration 是否关联正确 Secret，以及 Handler 是否按预期引用。不要通过开放所有出站域名或把 API Key 写入代码来恢复服务。

## 验收清单

- 只允许业务必需的目标域名；
- Secret 与 Integration 的权限范围最小化；
- Procedure/UDF 仅声明需要的 Integration；
- 超时、限流、错误返回和重试行为经过测试；
- 生产日志不暴露 Secret 和敏感响应；
- 凭证轮换、紧急撤销和调用审计有明确责任人。

## 自测

1. EAI 控制的是 Snowflake 的哪条网络访问路径？它与客户端入站 Network Policy 有什么区别？
2. API 凭证、Network Rule 和 External Access Integration 应如何分工和授权？

## 参考资料

- [External Network Access](https://docs.snowflake.com/en/developer-guide/external-network-access/intro)
- [External Access Integrations](https://docs.snowflake.com/en/sql-reference/sql/create-external-access-integration)
