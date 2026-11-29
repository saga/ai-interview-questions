# Iceberg 查询性能与文件布局治理

## 查询变慢，为什么可能是文件数量而不是 Warehouse

Iceberg 表在长期增量写入后产生大量小文件，Manifest 数量增加，查询需要读取更多元数据和文件。即使数据总量没有大幅增长，文件布局也可能拖慢查询。

## 观察文件与元数据

检查 Snapshot、Manifest、数据文件数量、文件大小分布和查询过滤条件。若表有大量小文件，评估压缩/重写；若分区与查询模式不匹配，评估 Partition Evolution；若扫描范围过大，检查统计信息和谓词下推能力。

## 维护成本与查询收益

文件重写会消耗计算资源并产生新 Snapshot。应按数据变化频率和查询负载安排维护窗口，避免过度重写。跨引擎查询还要测试不同引擎对文件布局和统计信息的使用方式。

## 自测

1. 为什么大量小文件会影响查询？
2. 文件重写为什么也需要成本预算和维护窗口？
3. Snowflake 查询变慢时，如何区分 Warehouse 资源不足与 Iceberg 文件布局问题？

## 参考资料

- [Iceberg Table Maintenance](https://docs.snowflake.com/en/user-guide/tables-iceberg-maintenance)
- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)

## 如何区分元数据瓶颈和数据扫描瓶颈

如果查询启动阶段耗时明显、Manifest 数量很多，优先检查元数据规模；若扫描大量 Parquet 文件但返回很少数据，检查分区裁剪、文件统计和查询过滤；若少数超大文件导致并行度不足，则评估文件重写。不同问题需要不同维护动作，不能把所有慢查询都归结为小文件。


## 上线验收补充

对照维护前后查询 Profile 时，应固定 Warehouse、查询参数和 Snapshot，避免缓存和数据变化掩盖文件布局优化效果。

若维护成本高于查询收益，应调整维护频率或恢复原文件布局策略。
