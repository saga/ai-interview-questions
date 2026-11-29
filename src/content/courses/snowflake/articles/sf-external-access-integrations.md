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