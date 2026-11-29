# Marketplace Listing 的发布与生命周期

## Listing 发布成功，为什么还不代表数据产品准备好了

数据团队把市场数据发布到 Marketplace，消费者可以发现产品，但字段定义不清、刷新状态不透明，支持渠道也没有准备。Listing 是分发和发现机制，不替代数据产品本身的质量与服务管理。

## 发布前准备

明确产品类型、数据范围、许可和合同权利、敏感字段、消费者资格、刷新频率、示例查询、支持联系人和价格/试用策略。提供方应先完成 Secure Share 或 Native App 的技术准备，再配置 Listing。

## 生命周期管理

发布后持续维护版本、文档、消费者通知、弃用和终止策略。Schema 变化、数据质量事件和服务中断都需要有通知机制。消费者应知道当前数据的时间点和质量状态。

## 常见误区

把 Listing 当作质量认证；没有检查数据许可；忽略消费者支持和版本管理；产品下架后不处理消费者已复制的数据。

## 自测

1. Marketplace Listing 与 Secure Share 的关系是什么？
2. 发布前为什么必须确认数据使用权和许可？
3. Listing 下架是否自动删除消费者已经复制的数据？

## 参考资料

- [About Listings](https://docs.snowflake.com/en/collaboration/collaboration-listings-about)
- [Prepare Data for a Listing](https://docs.snowflake.com/en/collaboration/provider-listings-preparing)

## 上架后的运营责任

Listing 发布后，Provider 仍需响应质量问题、维护文档、通知字段变化并管理版本。对付费或受许可限制的数据，还要核对使用范围、订阅状态和合同约束。产品下架前通知消费者并给出迁移或导出窗口，终止后保留必要的交易和合规记录。


## 消费者反馈与产品改进

定期汇总消费者的查询模式、数据质量反馈和文档问题，将其转成产品路线图。对数据覆盖范围或许可条件变化，及时更新 Listing 描述，避免消费者基于过期信息作出采购或架构决策。
