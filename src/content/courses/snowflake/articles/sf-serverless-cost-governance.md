# Serverless 功能成本与责任治理

平台团队发现夜间 Warehouse 都已暂停，账单仍有持续消耗。原因可能来自 Serverless Task、Snowpipe、自动聚簇、Search Optimization、物化视图维护或其他托管服务。Serverless 不是免费，也不代表无需容量和预算治理。

## 先按计量来源分类

Warehouse Compute 与 Serverless Compute 使用不同计量路径。Storage 和 Data Transfer 也有各自费用。成本分析要按服务和使用对象拆分，不能只看 Warehouse Metering History。

例如，Warehouse Resource Monitor 可以帮助控制 Warehouse 使用，但不能覆盖所有 Serverless 服务。对每项服务，应找到对应的 Account Usage 计量来源和数据刷新延迟。

## 识别责任对象

为每项 Serverless 功能记录 Owner、业务目的、输入规模、运行频率、预期收益和停用条件。对自动维护能力，检查数据变化频率、索引规模和查询收益；对 Snowpipe，检查文件数量、到达模式和加载延迟；对 Serverless Task，检查执行频率、失败重试和实际工作量。

## 建立异常检测

按天或小时计算基线，检测 Credits、运行次数、数据量和单位成本偏离。告警要指出功能对象和责任团队，而不是只报一个账户总额。停用功能前评估其数据新鲜度、性能或业务 SLO 影响。

## 案例：Warehouse 已暂停，账单仍增加

Task、自动聚簇和 Snowpipe 在夜间持续产生 Serverless Credits，Warehouse Resource Monitor 显示正常并不代表账户总成本受控。财务与平台团队应按服务类型读取 Account Usage 成本视图，建立服务、数据库、标签和业务域的归属规则，并结合任务历史和服务用量定位异常增长。

验收时将账单周期成本与服务级用量汇总对账，明确哪些服务可暂停、哪些只能告警以及谁负责异常费用。

## 治理建议

- 服务目录记录 Serverless 功能、Owner 和业务用途；
- 计量来源、刷新延迟和归属规则明确；
- 单位成本与业务量一起观察；
- 对异常增长建立告警和升级路径；
- 停用或调整前评估数据新鲜度和性能影响。

## 场景分析

平台团队发现 Warehouse 都已暂停，但月度 Credits 仍持续增长。将 Account Usage 成本按服务类型拆开后，发现自动聚簇和 Snowpipe 的用量增加。下一步关联服务对象、数据变化量、文件到达频率和业务 Owner，判断增长来自业务量还是效率退化，再决定调整服务范围或维护频率；不能简单暂停所有 Serverless 功能。

## 自测

1. 是否覆盖 Warehouse 以外的成本来源？
2. 是否区分直接计量和估算分摊？
3. 每项服务是否有 Owner 和业务目的？
4. 成本治理是否考虑业务 SLO？

## 参考资料

- [Cost Management](https://docs.snowflake.com/en/user-guide/cost-management)
- [Serverless Tasks](https://docs.snowflake.com/en/user-guide/tasks-intro)
- [Snowpipe](https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro)
