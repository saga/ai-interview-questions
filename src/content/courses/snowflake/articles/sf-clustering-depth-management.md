# Clustering Key、Depth 与自动聚簇治理

大表不一定需要显式 Clustering Key。Snowflake 自动管理微分区；Clustering Key 适用于特定查询模式下，数据自然组织无法提供足够裁剪的场景。设置聚簇键会带来维护成本，必须用查询证据证明收益，而不是看到表变大就启用自动聚簇。

## 先从查询模式判断

观察常用过滤列、Join 列和时间范围。键的基数、数据分布和过滤模式都重要。高基数列并不总是好键；多个列的组合顺序也会影响聚簇效果。不要把所有经常出现在 WHERE 中的列都加入 Clustering Key。

例如交易表既有按 POSTING_DATE 的范围报表，也有按 ACCOUNT_ID 的点查。一个复合 Clustering Key 未必同时改善两类负载。应先从 Query History 选出最常见且扫描成本最高的查询，再决定是否需要显式聚簇。

## 查看聚簇信息

可以使用 SYSTEM$CLUSTERING_INFORMATION 查看聚簇信息和重叠情况。Clustering Depth 反映数据在微分区上的重叠程度，但不是查询性能的唯一指标。还要结合实际 Query Profile、扫描分区、查询延迟和维护 Credits。

低 Depth 不保证每条查询都快；高 Depth 也不一定意味着必须启用 Automatic Clustering。要看查询是否真的依赖相关列过滤，以及扫描成本是否造成业务问题。

## 决策与回滚

在代表性查询上记录基线，再创建聚簇键并观察收益和成本。若查询模式变化、维护成本过高或收益有限，应评估调整或移除。启用 Automatic Clustering 后，持续观察维护 Credits 和查询收益，不要只看查询耗时。

对某些点查模式，Search Optimization 可能比聚簇更合适；对其他查询，改写 SQL 或改善装载顺序可能更便宜。选择应基于查询模式，而不是功能偏好。

## 案例：日期过滤收益明显，账户点查没有改善

交易表增加按 POSTING_DATE 的聚簇后，月度报表扫描量下降，但账户点查仍然较慢。说明聚簇键主要改善了日期范围查询，不能解决所有访问模式。团队应单独评估 ACCOUNT_ID 点查是否适合 Search Optimization，而不是继续叠加更多聚簇列。

## 自测

1. 是否有高成本查询证据支持 Clustering Key？
2. 是否理解 Depth 不能单独代表查询性能？
3. 是否将 Automatic Clustering Credits 纳入成本评估？
4. 是否比较过 SQL 优化和 Search Optimization 等替代方案？

## 参考资料

- [Clustering Keys and Clustered Tables](https://docs.snowflake.com/en/user-guide/tables-clustering-keys)
- [Micro-partitions](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)
