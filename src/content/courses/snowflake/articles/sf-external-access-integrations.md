# External Access Integration 与出站访问控制

## Stored Procedure 能访问公网 API，是否意味着它可以访问所有网站

某个 Python Procedure 需要调用企业汇率 API。安全团队要求只允许访问指定域名，并使用受控凭证。External Access Integration 用于定义受支持处理程序访问外部网络的允许规则和凭证关联。

## 先区分入口与出口

Network Policy 控制客户端进入 Snowflake；External Access Integration 控制 Snowflake 处理程序向外部网络访问。二者解决不同方向的问题。为 Snowflake 配置入站网络限制，并不会自动限制 UDF 或 Procedure 的出站访问。

## 组成部分

通常需要 Network Rule 定义允许的外部主机或网络规则，Secret 保存受控凭证，External Access Integration 将规则和 Secret 授权给特定 Handler。Procedure/UDF 还需要在定义中声明使用该 Integration。具体支持的语言、网络规则类型和权限要求应按当前文档核对。

## 安全设计

只允许必要域名和端口；凭证存入 Snowflake Secret 或企业管理机制；限制谁可以创建和使用 Integration；记录外部调用失败和返回状态。避免开放通配域名，避免把 API Key 写进代码。

## 自测

1. Network Policy 与 External Access Integration 分别控制哪个方向？
2. 为什么只允许域名还不够，还要控制 Secret 的访问？
3. 生产 Handler 为什么不应拥有任意公网出站能力？

## 参考资料

- [External Network Access](https://docs.snowflake.com/en/developer-guide/external-network-access/intro)
- [External Access Integrations](https://docs.snowflake.com/en/sql-reference/sql/create-external-access-integration)
## 把出站访问当成一条受控依赖链

以调用外部汇率服务为例，Snowflake 中的 Python Handler 需要完成 DNS 解析、建立 TLS 连接、通过允许的网络规则到达目标主机，再从受控 Secret 读取 API 凭证，最后处理 HTTP 状态码和响应内容。任何一环失败，都可能表现为 Procedure 执行失败；只看 SQL 错误文本很容易把网络问题误判为凭证问题。

External Access Integration 并不是一个“打开互联网”的开关。Network Rule 描述允许的外部网络目标，Secret 保存认证材料，Integration 将允许的规则和 Secret 组合成可授权的出站能力，Handler 在定义中显式引用该 Integration。创建和使用这些对象的权限应分开管理：平台团队控制规则与 Integration，应用团队只获得所需对象的使用权限。

## 设计时要检查的四个边界

第一是目标范围：只允许明确的主机和必要端口，不要用宽泛通配符把任意域名放进白名单。第二是凭证范围：Secret 应只保存调用所需的凭证，调用方不应获得读取或导出 Secret 明文的能力。第三是代码范围：只有确实需要出站访问的 UDF/Procedure 才引用 Integration。第四是运行范围：记录调用目标、请求结果、超时和错误类别，避免把敏感 Header 或 Token 写入日志。

还要考虑 API 返回内容是不可信输入。外部服务可能返回异常大的响应、错误格式或恶意内容；Handler 应设置超时、限制响应体大小、校验状态码和字段类型。若 API 地址或路径由用户参数决定，必须防止参数被用于访问未批准的内部或外部地址。

## 故障定位不要一上来就扩大白名单

连接失败时，按证据区分 DNS/主机名错误、Network Rule 未覆盖目标、Integration 未授权、Secret 未绑定、TLS 证书问题、远端 API 拒绝和响应超时。先记录目标主机、时间、请求 ID、错误类别和 Handler 版本，再做最小范围验证。临时加入更宽泛域名虽然可能让测试通过，却会把安全边界扩大，并掩盖真正配置错误。

网络策略和出站访问要分开审查。Network Policy 主要约束客户端进入 Snowflake 的网络来源；External Access Integration 管理 Snowflake 代码向外部网络发起的连接。一次安全评审需要分别回答“谁能连进来”和“哪些代码能连出去”。
