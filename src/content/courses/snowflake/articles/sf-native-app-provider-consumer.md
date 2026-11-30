# Native App Provider 与 Consumer 安全责任

## 应用安装成功，为什么仍需要消费者授权

Provider 发布 Native App，Consumer 安装后发现应用无法访问自己的数据。Native App 的安装、Application Role、Reference 和消费者授权共同决定应用能做什么。安装成功不是无限授权。

## Provider 责任

Provider 负责包内容、Setup Script、版本、Patch、Release Channel、应用权限请求和升级兼容。应用应只请求必要权限，清楚说明数据访问和外部连接用途。

## Consumer 责任

Consumer 审查应用请求的权限，授予 Application Role，并决定是否允许应用引用本账户对象。消费者还要评估应用升级对数据访问和运行行为的影响。

## 发布和升级

测试安装、升级、回滚和权限变化；明确哪些对象由 Provider 创建，哪些由 Consumer 提供；避免 Setup Script 隐式授予过宽权限。应用升级后要重新验证关键业务路径。

## 自测

1. Native App 安装成功为什么不意味着可以访问消费者的所有表？
2. Provider 和 Consumer 分别负责哪些安全决策？
3. 升级 Native App 时为什么需要检查权限请求变化？

## 参考资料

- [Snowflake Native Apps Overview](https://docs.snowflake.com/en/developer-guide/native-apps/introduction)
- [Native App Security](https://docs.snowflake.com/en/developer-guide/native-apps/security)

## 权限请求与升级回归

Provider 每次增加 Application Role 或 Reference Usage 时，都应解释新增权限的业务目的；Consumer 在升级前检查权限差异，并在测试环境验证应用行为。若升级需要访问新的消费者对象，应由消费者明确批准，而不是因为之前安装过应用就自动开放。升级测试还要覆盖降级、撤销权限和应用卸载后的残留对象。


## 权限请求的适用边界与风险

Native App 的安装权限、Application Role 和对消费者对象的引用授权是不同控制。Provider 不能仅凭应用安装就假设可以读取消费者所有数据；Consumer 也不能把应用升级视为无风险的软件更新。每次新增权限、对象引用或外部访问都应重新审查。
