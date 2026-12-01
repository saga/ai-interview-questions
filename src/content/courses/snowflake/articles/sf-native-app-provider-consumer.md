# Native App Provider 与 Consumer 安全责任

Provider 发布 Native App，Consumer 安装后发现应用无法访问自己的数据。Native App 的安装、Application Role、Reference 和消费者授权共同决定应用能做什么。安装成功不是无限授权，应用发布者也不能假设自己可以读取消费者账户中的任意对象。

## Provider 的责任

Provider 负责包内容、Setup Script、版本、Patch、Release Channel、应用权限请求和升级兼容。应用应只请求必要权限，清楚说明数据访问和外部连接用途。新增权限、Reference 或外部访问能力时，应解释业务目的和影响。

发布前要测试安装、升级、失败恢复和卸载，确保 Setup Script 可重复执行，并避免隐式授予过宽权限。

## Consumer 的责任

Consumer 审查应用请求的权限，授予 Application Role，并决定是否允许应用引用本账户对象。消费者还要评估应用升级对数据访问和运行行为的影响。安装后应确认哪些对象由 Provider 创建，哪些对象由 Consumer 提供，以及应用实际能够访问哪些数据。

## Reference 与数据访问

应用若需要读取消费者账户中的数据库、Schema 或其他对象，应通过受支持的 Reference 机制建立明确引用和授权。不能把应用安装成功当作对整个消费者账户的授权。消费者也应定期复核不再使用的应用和权限。

## 发布和升级测试

测试安装、升级、回滚和权限变化；明确 Provider 与 Consumer 各自创建和管理的对象；验证升级后原有数据和应用行为仍符合预期。应用升级如果新增权限请求，应由 Consumer 明确审查，而不是因为之前安装过应用就自动开放。

## 案例：升级后应用要求新的数据访问权限

Provider 为应用增加客户分层功能，需要访问 Consumer 的新 Schema。Consumer 应先核对新权限是否与应用用途一致，再在测试环境授权并验证结果。若该权限超出业务目的，应拒绝或要求 Provider 提供更窄的访问方式。

## 自测

1. Provider 是否清楚说明权限请求和外部访问用途？
2. Consumer 是否审查 Application Role 和 Reference？
3. 升级是否重新检查权限变化？
4. 卸载和权限撤销是否有清理与验证流程？

## 参考资料

- [Snowflake Native Apps Overview](https://docs.snowflake.com/en/developer-guide/native-apps/introduction)
- [Native App Security](https://docs.snowflake.com/en/developer-guide/native-apps/security)
