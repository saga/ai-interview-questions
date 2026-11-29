# Clustering Key、Depth 与自动聚簇治理

## 表很大就应该设置 Clustering Key 吗

大表不一定需要显式聚簇。Snowflake 自动管理微分区；Clustering Key 适用于特定查询模式下，数据自然组织无法提供足够裁剪的场景。设置聚簇键会带来维护成本，必须用查询证据证明收益。

## 选择键的依据

观察常用过滤列、Join 列和时间范围。键的基数、数据分布和过滤模式都重要。高基数列并不总是好键；多个列的组合顺序也会影响聚簇效果。不要把所有经常出现在 WHERE 中的列都加入 Clustering Key。

## 查看聚簇状态

使用 SYSTEM$CLUSTERING_INFORMATION 查看聚簇信息和重叠情况。Clustering Depth 反映数据在微分区上的重叠程度，但不是查询性能的唯一指标。还需看实际 Query Profile、扫描分区和维护 credits。

## 决策与回滚

在代表性查询上记录基线，再创建聚簇键并观察收益和成本。若查询模式变化、维护成本过高或收益有限，应评估调整或移除。不要仅凭一个 Depth 数值决定是否启用自动聚簇。

## 自测

1. 为什么大表不一定需要 Clustering Key？
2. Clustering Depth 能说明什么，不能单独证明什么？
3. 启用 Automatic Clustering 后应持续监控哪些成本？

## 参考资料

- [Clustering Keys and Clustered Tables](https://docs.snowflake.com/en/user-guide/tables-clustering-keys)
- [Micro-partitions](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)