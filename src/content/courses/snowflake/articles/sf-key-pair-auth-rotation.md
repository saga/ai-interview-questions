# Key Pair Authentication 与密钥轮换

## 自动化任务为什么不应该长期使用个人密码

CI Runner 每天执行 Snowflake 部署。使用个人密码会把人员生命周期和自动化运行绑在一起，也增加密码泄露风险。Key Pair Authentication 使用公私钥对进行身份验证，私钥由客户端安全保存，公钥注册到 Snowflake 用户。

## 密钥边界

私钥不应写入 Git、容器镜像或日志；优先放在企业 Secret Manager 中，并限制读取身份。Snowflake 用户可配置公钥指纹，自动化身份应与人员身份分离，并只授予部署所需 Role。

## 轮换流程

生成新密钥；将新公钥添加到用户可用的公钥槽位；在测试环境验证连接；更新 Secret Manager；切换生产任务；确认旧密钥不再使用后撤销。具体公钥槽位和轮换行为应按当前官方文档核对。

## 诊断

认证失败时检查用户标识、账户 URL、密钥格式、加密算法、指纹和会话 Role。不要通过给自动化用户授予 ACCOUNTADMIN 来“解决”权限错误。

## 自测

1. 为什么自动化服务应使用独立身份而不是个人密码？
2. 轮换时为什么要先验证新密钥再撤销旧密钥？
3. Key Pair Authentication 成功但 SQL 被拒绝，应检查哪一层？

## 参考资料

- [Key Pair Authentication](https://docs.snowflake.com/en/user-guide/key-pair-auth)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)

## 密钥泄露与应急撤销

轮换是常规维护，泄露响应则需要立即撤销风险凭证。应急流程要能定位该密钥关联的 Snowflake 用户、运行环境和最近登录活动，撤销旧公钥后检查是否存在异常查询或权限变更。不要把密钥轮换只做成每季度换一次文件；还要监控 Secret Manager 读取行为、自动化任务使用的身份和凭证到期情况。
