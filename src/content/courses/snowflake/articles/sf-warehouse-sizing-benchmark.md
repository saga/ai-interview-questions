# Warehouse 规格选择与可重复基准测试

## 把 Warehouse 调大后，为什么成本涨了而报表只快一点

Warehouse 规格影响可用计算资源，但查询性能还受扫描、Join、数据倾斜、并发、缓存和外部依赖影响。更大的 Warehouse 不会自动修复低效 SQL，也不保证所有查询线性提速。

## 先判断瓶颈类型

若单个查询计算密集、执行阶段持续占用资源，可以测试更大规格；若主要是排队，先分析并发和隔离；若扫描量过大，先优化过滤和微分区裁剪；若 Join 放大，先修正数据模型。Warehouse 规格是资源配置，不是通用性能开关。

## 建立公平基准

选取代表性查询，固定数据快照、参数、Role 和 Warehouse 类型。分别测试冷缓存和热缓存；记录运行时间、扫描字节、分区扫描、排队时间和 credits。对不同规格至少重复多次，避免把偶然波动当作收益。

## 决策看单位业务成本

例如每小时处理的交易批次数、每百万行转换成本、每个报表请求的 credits。若 Large 仓库快 20%，但成本增加一倍且业务 SLO 已满足，未必值得升级。可考虑专用 Warehouse、自动暂停和任务时段调度。

## 自测

1. 查询执行时间很短但排队很久，增大 Warehouse 是否优先选项？
2. 为什么性能测试要区分冷缓存和热缓存？
3. 如何用单位业务成本判断规格升级是否合理？

## 参考资料

- [Warehouse Overview](https://docs.snowflake.com/en/user-guide/warehouses-overview)
- [Understanding Compute Cost](https://docs.snowflake.com/en/user-guide/cost-understanding-compute)