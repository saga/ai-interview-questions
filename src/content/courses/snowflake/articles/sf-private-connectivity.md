# Private Connectivity 与数据平台网络架构

## 禁止公网访问后，为什么应用仍无法连接

企业要求 Snowflake 访问通过私有网络路径。网络团队启用了 Private Connectivity，但 DNS、路由、私有端点、客户端网络和 Snowflake 账户配置没有全部对齐，应用仍然连接失败。

## 私有连接不是单一开关

Private Connectivity 涉及云平台私有端点、DNS 解析、网络路由、Snowflake 账户支持和客户端配置。不同云平台和部署区域的实现细节不同，不能把 AWS PrivateLink 的配置步骤直接套到 Azure 或 GCP。

## 设计时确认路径

画出客户端、企业网络、云私有端点、Snowflake 服务和外部依赖的路径。确认认证请求、SQL 请求、Stage 数据访问和外部函数出站访问是否走同一网络路径。它们通常属于不同信任方向。

## 验收

从实际客户端解析目标域名，检查连接目标、证书和网络路径；分别测试 Snowsight、驱动、CLI、CI 和云工作负载；确认公网访问策略与私有路径策略一致。保留网络故障时的应急访问方案。

## 自测

1. 为什么 Private Connectivity 不只是创建一个私有端点？
2. 客户端进入 Snowflake 与 Snowflake 访问外部云存储，是否属于同一网络方向？
3. DNS 仍解析到公网地址时应如何排查？

## 参考资料

- [Private Connectivity](https://docs.snowflake.com/en/user-guide/private-connectivity)
- [Network Policies](https://docs.snowflake.com/en/user-guide/network-policies)

## 网络故障定位顺序

连接失败时先检查客户端 DNS 解析，再检查私有端点状态、路由和安全组，随后确认 Snowflake 账户的 Private Connectivity 配置和证书链。若 Snowsight 可用但应用驱动失败，重点检查驱动访问的辅助域名和连接参数。若查询能运行但 Stage 文件访问失败，应单独检查对象存储路径和集成网络，不要把所有故障都归结为主 SQL 连接。
