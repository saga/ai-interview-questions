# Materialized View 的刷新成本与选型

## 查询变快了，为什么账单也增加

团队创建 Materialized View 预计算复杂聚合，BI 查询明显变快，但平台账单增加。物化结果需要存储，也需要在底层数据变化时维护。性能收益不是免费的。

## 什么时候适合

当查询模式重复、计算昂贵、结果被频繁访问且数据变化相对可控时，可以评估 Materialized View。它与普通 View 不同：普通 View 保存查询定义，读取时访问底层数据；Materialized View 保存预计算结果并由 Snowflake 维护。

## 选择前比较替代方案

可比较普通 View、Materialized View、Dynamic Table 和预聚合表。若需要复杂多层转换和可控新鲜度，Dynamic Tables 可能更合适；若仅需逻辑封装，普通 View 足够；若业务需要明确批次和自定义处理，手工管道可能更合适。功能限制和成本应按当前文档确认。

## 评估成本

记录查询频率、平均扫描量、响应时间、维护费用和存储量。测试时不要只比较查询耗时，也要计算物化维护和存储成本。对数据更新频繁、消费者很少的对象，可能得不偿失。

## 场景推演：生产数据中的边界与验证

假设多个报表反复计算同一套日级客户资产聚合，Materialized View 可能降低重复计算，但底层频繁更新会触发维护成本，且并非所有查询形态都能受益。先从 Query History 找出重复且稳定的查询模式，评估源表变更频率、聚合结果大小和维护费用，再以代表性查询验证是否命中。若报表只在月末运行一次，预计算带来的维护成本可能高于节省的计算。

## 自测

1. 普通 View 与 Materialized View 的数据维护方式有何区别？
2. 为什么物化结果会增加成本？
3. 哪些场景下 Dynamic Table 或普通 View 可能比 Materialized View 更合适？

## 参考资料

- [Materialized Views](https://docs.snowflake.com/en/user-guide/views-materialized)
- [Dynamic Tables](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview)

## 生产选型检查表

在决定物化前，先统计查询频率、底层数据变更频率、聚合复杂度和消费者数量。一个每小时更新、每天只访问一次的汇总视图，未必值得持续维护；一个被数百个用户高频访问且计算昂贵的结果，可能更适合预计算。上线后分别监控查询节省的计算、物化维护和存储成本，并为定义变化安排重建与验证。若只看查询变快而忽略维护成本，容易把优化变成长期账单增长。
