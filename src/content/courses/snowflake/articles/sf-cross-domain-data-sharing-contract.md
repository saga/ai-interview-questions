# 跨域数据共享与消费者责任

## 发布一张共享视图，为什么还需要明确消费者责任

风险团队共享客户分层数据给财富管理团队。财富管理把结果复制到自己的 Mart，并增加营销标签。后来客户分层定义发生变化，双方对旧数据是否需要重算、是否允许继续导出产生争议。

共享数据不意味着共享业务责任。提供方负责定义和维护发布接口，消费者负责合法使用、下游派生和访问控制；双方还需要约定质量、时效、变更通知和停止使用机制。

## Snowflake Secure Data Sharing 的特点

Secure Data Sharing 允许消费者通过共享对象读取提供方数据，通常不需要把提供方数据复制到消费者账户。提供方可以通过 Share 和 Secure View 控制暴露范围。消费者仍需在自己的账户中创建数据库并授予适当角色访问。

共享机制不替代业务协议。它不会自动判断消费者是否有合法用途，也不会替消费者管理其复制到外部系统的数据。

## 契约应包含什么

共享契约要写明数据集、字段、粒度、刷新时效、质量规则、允许用途、禁止再共享、保留期、变更窗口、支持渠道和终止条件。涉及个人信息、跨境或受监管数据时，必须先完成法律和合规审批。

## 运行中如何管理

提供方监控共享对象和消费者使用情况；消费者确认版本和质量状态；重大变更应通知并提供迁移窗口。消费者复制数据后，应保留源版本和提取时间，避免把历史快照误当成实时共享结果。

## 常见误区

把 Secure Share 当成业务审批；认为数据不复制就没有下游风险；只定义技术访问而不定义使用目的；共享结束后不处理消费者副本。

## 自测

1. Secure Data Sharing 不复制提供方数据，为什么仍需要消费者用途治理？
2. 消费者把共享数据复制到自己的 Mart 后，谁负责其后续保留和访问？
3. 共享接口改变粒度时，为什么必须走契约变更流程？

## 参考资料

- [Secure Data Sharing](https://docs.snowflake.com/en/user-guide/data-sharing-intro)
- [Secure Views](https://docs.snowflake.com/en/user-guide/views-secure)
- [Share Data Across Regions and Cloud Platforms](https://docs.snowflake.com/en/user-guide/secure-data-sharing-across-regions-platforms)