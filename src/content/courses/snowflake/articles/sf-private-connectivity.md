# Private Connectivity 与数据平台网络架构

企业要求 Snowflake 访问通过私有网络路径。网络团队启用了 Private Connectivity，但应用仍然无法连接。原因可能是 DNS、路由、私有端点、客户端网络、账户配置或证书链没有全部对齐。Private Connectivity 不是单一开关，而是一条端到端的连接路径。

## 先画清楚访问方向

至少区分几条路径：

- 用户或应用客户端连接 Snowflake；
- Snowflake 访问外部 Stage 或云存储；
- Snowflake Handler 向外部 API 发起请求；
- BI、Notebook、CI Runner 或应用服务通过驱动连接。

它们的网络方向、身份和安全控制不同。客户端进入 Snowflake 的私有连接，不代表 Snowflake 向外部服务的出站访问也自动变成私有。

## 私有连接的关键组成

具体实现取决于云平台和部署 Region，通常涉及云端私有端点、DNS 解析、路由、安全规则、Snowflake 账户配置和客户端连接参数。不能把 AWS PrivateLink 的配置步骤直接套用到 Azure 或 GCP。

架构图应标出客户端网络、私有端点、Snowflake 服务、DNS 解析路径、身份认证和外部依赖。还要明确哪些域名需要私有解析，哪些辅助服务可能仍需要单独配置。

## 分客户端验证

不要只用一个客户端测试。应分别验证 Snowsight、JDBC/ODBC 驱动、SnowSQL/CLI、CI Runner 和云工作负载。某个客户端成功，不代表其他客户端使用的辅助域名、认证流程和连接参数也正确。

若企业要求禁止公网访问，应同时验证公网路径确实被限制，并保留经过批准的应急访问方案。不要为了“排障方便”长期保留绕过私有网络的路径。

## 案例：主 SQL 连接正常，Stage 文件访问失败

用户可以连接 Snowflake 并执行 SQL，但 COPY INTO 无法读取外部 Stage。此时主 SQL 连接已建立，故障可能位于外部存储的 IAM、Storage Integration、DNS 或网络路径。应单独检查数据访问路径，而不是重复修改客户端私有端点。

## 故障定位顺序

1. 从实际客户端检查 DNS 解析结果；
2. 检查私有端点状态、路由和安全规则；
3. 确认 Snowflake 账户的 Private Connectivity 配置；
4. 检查证书链和驱动连接参数；
5. 区分主 SQL 连接、Stage 数据访问和外部出站调用；
6. 用真实应用和工作负载验证端到端行为。

## 自测

1. 是否区分入站客户端连接和 Snowflake 出站访问？
2. 是否为每种客户端做了连接测试？
3. DNS、路由、证书和账户配置是否一致？
4. 是否验证公网路径受限并保留受控应急方案？

## 参考资料

- [Private Connectivity](https://docs.snowflake.com/en/user-guide/private-connectivity)
- [Network Policies](https://docs.snowflake.com/en/user-guide/network-policies)
