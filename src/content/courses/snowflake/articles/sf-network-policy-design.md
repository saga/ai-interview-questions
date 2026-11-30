# Network Policy 与客户端访问边界

## 用户有正确 Role，为什么仍然无法登录

某分析师在新办公网络无法连接 Snowflake。用户名、密码和 Role 都正确，登录仍被拒绝。Network Policy 可能限制允许的 IP 地址或网络范围。身份认证与网络准入是不同控制层。

## Network Policy 的作用

Network Policy 限制客户端访问来源，不能代替 MFA、SSO、Role 授权或数据访问策略。若企业使用 VPN、代理、NAT 和云工作负载，需要确认 Snowflake 实际看到的出口地址，而不是用户设备的本地 IP。

## 部署策略时的风险

错误的账户级 Network Policy 可能锁住管理员和自动化服务。应先建立应急访问路径、测试范围和回滚方法，再扩大策略覆盖。不要把一个办公网段清单直接复制到所有环境。

## 验收

从允许和拒绝网络分别测试登录；检查应用、CI Runner、外部连接器和灾备账户；记录策略变更审批与恢复方式。网络准入成功后仍要验证身份和对象授权。

## 场景推演：生产数据中的边界与验证

假设 Snowflake 仅允许企业办公网和受控云运行环境访问，但运维人员还需从灾备网络执行恢复。网络策略应同时覆盖正常出口、VPN、云 NAT 地址和灾备地址，并区分账户级与用户级策略的适用范围。变更前从每个入口执行连接测试，保留回退管理员会话和紧急访问路径；仅验证办公网成功不足以证明策略安全，必须确认非授权来源确实被拒绝。

## 自测

1. Network Policy 与 Role 分别控制什么？
2. 为什么需要确认 Snowflake 实际看到的出口 IP？
3. 账户级网络策略变更前应准备哪些应急措施？

## 参考资料

- [Network Policies](https://docs.snowflake.com/en/user-guide/network-policies)
- [Authentication Policies](https://docs.snowflake.com/en/user-guide/authentication-policies)

## 变更前后的连通性验证

在部署网络策略前，列出所有合法入口：办公网、VPN、CI Runner、应用子网、合作伙伴连接和应急管理员路径。逐一确认 Snowflake 看到的出口地址，并在测试账户验证允许和拒绝行为。变更后检查登录历史和连接器错误；若某个自动化身份被拒绝，不能临时扩大整个允许网段，应先确认它的真实运行出口和业务归属。
