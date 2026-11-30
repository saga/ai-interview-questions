# Serverless 功能成本与责任治理

## Warehouse 已暂停，为什么 Credits 仍在消耗

平台团队发现夜间 Warehouse 都已暂停，账单仍有持续消耗。原因可能来自 Serverless Task、Snowpipe、自动聚簇、Search Optimization、物化视图维护或其他托管服务。Serverless 不是免费，也不代表无需容量和预算治理。

## 先按计量来源分类

Warehouse Compute 与 Serverless Compute 使用不同计量路径。Storage 和 Data Transfer 也有各自费用。成本分析要按服务和使用对象拆分，不能只看 Warehouse Metering History。

## 识别责任对象

为每项 Serverless 功能记录 Owner、业务目的、输入规模、运行频率、预期收益和停用条件。对自动维护能力，检查数据变化频率、索引规模和查询收益；对 Snowpipe，检查文件数量、到达模式和加载延迟；对 Serverless Task，检查执行频率和失败重试。

## 建立异常检测

按天或小时计算基线，检测 credits、运行次数、数据量和单位成本偏离。告警要指出功能对象和责任团队，而不是只报一个账户总额。停用功能前评估其数据新鲜度、性能或业务 SLO 影响。

## 场景推演：生产数据中的边界与验证

假设任务、自动聚类和 Snowpipe 在夜间持续产生 Serverless Credit，Warehouse Resource Monitor 显示正常并不代表账户总成本受控。财务与平台团队应按服务类型读取 Account Usage 成本视图，建立服务、数据库、标签和业务域的归属规则，并考虑用任务历史和服务用量定位异常增长。验收时将账单周期成本与服务级用量汇总对账，明确哪些服务可暂停、哪些只能告警以及谁负责异常费用。

## 自测

1. Warehouse 全部暂停后，哪些类型的 Snowflake 成本仍可能继续发生？
2. 为什么不能把 Serverless 消耗简单归到某个 Warehouse？
3. 停用自动维护功能前应评估哪些业务影响？

## 参考资料

- [Cost Management](https://docs.snowflake.com/en/user-guide/cost-management)
- [Serverless Tasks](https://docs.snowflake.com/en/user-guide/tasks-intro)
- [Snowpipe](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro)