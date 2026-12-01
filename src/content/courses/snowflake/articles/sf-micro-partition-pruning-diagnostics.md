# 微分区裁剪与扫描量诊断

交易表保存五年数据，报表只筛选某个交易日，却读取了大量微分区。Snowflake 会自动把表数据组织为微分区，并保存可用于裁剪的元数据；查询优化器可以跳过不可能包含目标值的分区。但裁剪效果取决于数据分布和过滤条件，不是写了 WHERE 就一定只扫描少量数据。

## 微分区元数据如何帮助裁剪

每个微分区保存列值范围等元数据。若过滤条件与某个微分区的值范围明显不相交，优化器可以跳过该分区。若数据写入顺序随机，同一日期的记录散落在许多微分区，日期过滤仍可能扫描大量分区。

例如，交易数据按到达时间写入，而报表按 POSTING_DATE 查询。即使只查询一天，写入过程把多个日期混在同一批次，也可能降低日期列的裁剪效果。

## 从 Query Profile 找证据

先运行一个具有代表性的查询，再查看 Query Profile 中 TableScan 的 Partitions Scanned 与 Partitions Total、扫描字节、过滤条件和执行时间。不要只看总耗时，因为 Warehouse 排队、缓存和并发也会影响结果。

例如，使用 POSTING_DATE >= '2026-11-01' AND POSTING_DATE < '2026-11-02' 这样的半开区间筛选单日数据，通常比对列套用复杂函数更容易让优化器利用范围信息。

如果扫描比例很高，按顺序检查：过滤列是否为预期数据类型，是否存在隐式类型转换；WHERE 条件是否对列套用了复杂函数；数据写入顺序和微分区重叠情况；查询是否选择了不必要的列或过宽时间范围；业务查询模式是否稳定到值得考虑聚类或其他优化。

## 不要一看到扫描高就创建 Clustering Key

Clustering 会带来维护成本，且不是每张表都需要。先确认查询是否高频、过滤条件是否稳定、表规模和数据变化模式是否支持该优化。对某些查询，减少扫描列、修正过滤表达式或调整装载顺序可能更便宜。

Search Optimization 也有不同适用场景，不能把它当作 Clustering 的替代品。应按查询谓词和数据访问模式选择。

## 案例：只查询一天却扫描大量数据

风险团队每天查询某交易日的交易记录，Query Profile 显示扫描了大部分微分区。检查后发现上游按多个来源随机合并批次，POSTING_DATE 与物理写入顺序关系较弱。团队先减少查询列并修正时间范围，再评估按常用过滤模式组织数据。前后对比固定 Warehouse 和数据范围，记录扫描分区、扫描字节、执行时间和维护成本。

## 场景分析

风险报表只查询一个交易日，Query Profile 却显示扫描了大部分微分区。先确认过滤列的数据类型和半开时间范围，再检查上游是否把多个业务日期随机混入同一批次，导致 POSTING_DATE 与微分区范围重叠。只有当低成本 SQL 改写和装载顺序调整仍无法满足 SLO，才进一步评估 Clustering Key 或 Search Optimization。

## 自测

1. 是否使用 Query Profile 的扫描证据，而不是凭感觉判断？
2. 是否检查过滤表达式、数据类型和写入分布？
3. 是否先评估低成本 SQL 改进？
4. 聚类或 Search Optimization 是否有量化收益依据？

## 参考资料

- [Micro-partitions and Data Clustering](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)
- [Query Profile](https://docs.snowflake.com/en/user-guide/ui-query-profile)
