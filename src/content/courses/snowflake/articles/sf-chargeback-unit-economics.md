# 成本分摊、Showback 与单位经济性

数据平台团队把 Warehouse Credits 按团队平均分摊，结果高频报表团队认为自己被多收费，数据科学团队则认为共享仓库不应按查询数计费。成本分摊要有透明规则和可追溯数据，而不是简单按部门人数或表数量平均。

## Showback 与 Chargeback

Showback 向团队展示使用量和估算成本，但不直接扣预算；Chargeback 将成本正式分配到成本中心。企业可以先建立 Showback，验证归属准确性，再逐步引入 Chargeback。

两者的差别不只是财务处理方式。Showback 的重点是让团队看见成本驱动因素；Chargeback 则要求分摊规则足够稳定，能够支持预算和责任归属。

## 设计分摊口径

对专用 Warehouse，按实际计量分配相对直接；对共享 Warehouse，可按 Query Attributed Credits、查询执行时间或资源消耗估算，但要说明误差和共享开销。Serverless、Storage 和 Transfer 应单独建立分摊规则，不能强行套用 Warehouse 的算法。

共享 Warehouse 的启动和空闲开销也需要分配。可以按查询使用比例、预先约定的固定比例或业务容量进行分摊，但应公开未归属部分和估算误差。

## 单位经济性比绝对成本更有意义

比较每百万条交易处理成本、每个活跃分析用户成本、每次数据产品刷新成本。业务量增长而单位成本下降，可能是平台效率提升；绝对成本上涨不一定代表浪费。

单位指标必须有稳定分母。例如每百万行处理成本要说明是输入行、成功处理行还是去重后业务记录；否则不同团队可能用不同口径比较。

## 案例：三个业务域共享 Snowflake 账户

财富管理、风险和监管报送团队共用账户，账单只有 Warehouse 总 Credits，无法解释各业务域成本。先为专属 Warehouse、任务和数据产品建立稳定的成本标签与 Owner 映射，再用 Query History、Warehouse Metering 和服务级用量形成可追溯分摊。

共享资源应定义分摊驱动因子，例如执行 Credits、运行时长或存储占用，并披露估算误差；不能把单一 SQL 的耗时简单当作完整成本。

## 自测

1. 是否区分 Showback 和 Chargeback？
2. 是否为共享资源定义透明的分摊驱动因子？
3. 是否区分直接计量和估算分摊？
4. 单位经济性的分母是否有统一定义？

## 参考资料

- [Cost Management](https://docs.snowflake.com/en/user-guide/cost-management)
- [Query Attribution](https://docs.snowflake.com/en/user-guide/cost-attributing)
