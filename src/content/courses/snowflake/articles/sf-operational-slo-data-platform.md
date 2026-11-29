# 数据平台 SLO、数据新鲜度与服务责任

## Warehouse 可用，为什么业务仍认为数据平台不可用

Snowflake 查询能正常执行，但交易数据比约定晚了两小时，风险模型无法按时计算。基础设施可用性并不等于数据服务可用性。数据平台 SLO 应覆盖业务可用、数据新鲜度、正确性和恢复能力。

## 定义用户能感知的指标

可用性关注消费者能否完成关键查询；Freshness 衡量数据相对源端的延迟；Completeness 衡量预期批次或记录是否到齐；Correctness 关注对账和业务规则；Latency 关注查询或数据产品响应时间。每项指标都需要计算窗口、数据来源和例外定义。

## 错误预算与业务影响

SLO 不应只追求 100%。需要定义错误预算、告警阈值和业务降级方案。例如财务日报在 08:00 前需达到 99.5% 完整度，未达到时明确标记 provisional，而不是发布看似完整的数字。

## 责任和监控

将数据产品 Owner、管道 Owner、平台 Owner 和消费者责任写入服务目录。监控同时覆盖 Task/Refresh 状态、数据批次水位、质量结果和查询体验。告警要能定位责任人和下一步动作。

## 自测

1. 查询服务可用但数据延迟两小时，为什么可能仍然违反 SLO？
2. Freshness 与 Completeness 分别衡量什么？
3. 未达到数据产品 SLO 时，如何避免消费者误用不完整数据？

## 参考资料

- [Dynamic Tables Monitoring](https://docs.snowflake.com/en/user-guide/dynamic-tables/monitoring)
- [Data Quality Introduction](https://docs.snowflake.com/en/user-guide/data-quality-intro)