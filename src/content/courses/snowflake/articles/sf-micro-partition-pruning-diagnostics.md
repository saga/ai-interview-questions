# 微分区裁剪与扫描量诊断

## 只查询一天数据，为什么扫描了整张大表

交易表保存五年数据，报表只筛选某个交易日，却读取了大量微分区。Snowflake 会自动把表数据组织为微分区，并保存可用于裁剪的元数据；查询优化器可跳过不可能包含目标值的分区。但裁剪效果取决于数据分布和过滤条件，不是写了 WHERE 就一定只扫描少量数据。

## 微分区元数据如何工作

每个微分区保存列值范围等元数据。若过滤条件与微分区范围明显不相交，优化器可以跳过该分区。若写入顺序随机、同一日期分散在许多微分区，日期过滤可能仍需要扫描大量数据。

## 如何观察

在 Query Profile 中查看 TableScan 的 partitions scanned 与 partitions total，并检查 bytes scanned、过滤条件和执行时间。示例：

~~~sql
SELECT COUNT(*)
FROM CURATED.TRANSACTIONS
WHERE POSTING_DATE >= '2026-11-01'
  AND POSTING_DATE <  '2026-11-02';
~~~

如果扫描比例很高，先确认列类型和过滤表达式是否可裁剪，再看数据写入顺序、时间跨度和微分区重叠。对日期列套复杂函数可能使过滤不易优化；通常优先使用范围条件。

## 优化顺序

先减少 SELECT 列和扫描范围；再检查装载顺序和查询模式；之后评估 Clustering Key 或 Search Optimization。不要一看到扫描高就立刻重建大表。优化要用同一查询、相近数据量和可比仓库条件做前后测量。

## 自测

1. 同样筛选一天，为什么随机写入的表可能比按日期聚集的表扫描更多？
2. Query Profile 中 partitions scanned/total 应如何解释？
3. 为什么不能只凭扫描比例决定创建 Clustering Key？

## 参考资料

- [Micro-partitions and Data Clustering](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)
- [Query Profile](https://docs.snowflake.com/en/user-guide/ui-query-profile)