# Snowflake 表布局：微分区、聚簇与搜索加速如何选

## 为什么加了聚簇键，查询更快了，账单却更高

一张订单表已经有数十 TB。查询通常按 EVENT_DATE 过滤，团队添加聚簇键后，扫描的微分区减少了；但自动重聚簇开始消耗 Credits，日常写入量越高，维护成本越明显。另一个查询只是按 CUSTOMER_ID 查少量记录，聚簇并没有给出最好的收益。

Snowflake 的性能优化不是先给每个字段建索引。标准表自动按微分区组织，查询通常先利用元数据剪枝；聚簇、Search Optimization、Secondary Index、Query Acceleration 和 Materialized View 解决的是不同访问模式，成本也不同。

## 微分区是默认布局，不需要手工按月分区

Snowflake 会自动把标准表拆成 micro-partitions。每个微分区通常包含 50–500 MB 未压缩数据，列式存储，并记录列值范围、Distinct 值数量等元数据。查询包含可剪枝的过滤谓词时，优化器可以排除不可能满足条件的微分区，再只读取需要的列。

这意味着创建表时不需要像传统数据库那样先定义月分区或日期分区。按日期组织数据能否发挥作用，取决于数据写入顺序、微分区值范围和查询谓词。并不是所有表达式都能剪枝；对列套函数、使用某些子查询表达式，或过滤条件与数据分布不匹配，都可能让扫描范围扩大。

先在 Query Profile 里看 PARTITIONS_SCANNED 与 PARTITIONS_TOTAL，再判断扫描是否值得优化。只有发现过滤条件实际读取了大量无关微分区，才需要进一步检查数据组织和查询写法。

## 聚簇键只适合少数大表和稳定的访问模式

Snowflake 通常已经能维持合理的数据聚簇。对于很大的表，随着持续 DML，微分区可能在关键过滤列上产生大量重叠。若查询经常按少数日期范围或维度组合做高选择性过滤，可以考虑 Cluster Key：

~~~sql
ALTER TABLE ANALYTICS.FACT_ORDERS
  CLUSTER BY (TO_DATE(EVENT_TS), REGION_ID);

SELECT SYSTEM$CLUSTERING_INFORMATION(
  'ANALYTICS.FACT_ORDERS',
  '(TO_DATE(EVENT_TS), REGION_ID)'
);
~~~

CLUSTERING_INFORMATION 返回重叠微分区数量、平均重叠深度等指标；深度越小，通常表示该列组合的聚簇状态越好。它并不直接告诉你这次查询节省了多少时间，还要结合代表性查询的扫描分区数和运行时间验证。

聚簇需要初始排序和后续维护 Credits。它通常更适合多 TB 级、持续被同一组过滤/排序条件访问的大表；小表、高频随机写入表、查询谓词变化很大的表，可能得不偿失。不要为了每条新查询都增加一套聚簇设计。

## Search Optimization 与 Secondary Index 适合点查，但不是同一用途

Search Optimization 适合高选择性的等值、IN、NULL、文本、子串、正则、VARIANT、结构化类型和部分空间查找。它维护搜索访问路径，帮助跳过无关微分区；查询仍然读取基础表的实际行。

Snowflake 的 Secondary Index 也属于 Search Optimization 服务，但适用范围不同：它支持标准表上的等值、范围和 IN 查询，可按有序键表达式剪枝；加入 INCLUDE 表达式后，在覆盖查询中可以直接从索引返回结果。它不是 Hybrid Table 的二级索引，也不支持 Iceberg 表、普通 View 或 Materialized View。

示例：

~~~sql
CREATE INDEX ORDERS_CUSTOMER_DATE_IDX
  ON ANALYTICS.FACT_ORDERS (CUSTOMER_ID, EVENT_TS)
  INCLUDE (ORDER_STATUS, NET_AMOUNT);
~~~

索引创建需要表 OWNERSHIP，以及 Schema 上 ADD SEARCH OPTIMIZATION 权限。每次扫描最多使用一个 Secondary Index；优化器会选预计剪枝收益最高的索引，而不会把多个索引叠加。若查询经常按 CUSTOMER_ID 点查，Secondary Index 值得测试；如果是通过 LIKE、SEARCH 或 VARIANT 路径查找，则应评估 Search Optimization 支持的对应谓词。两者都要计入搜索访问路径的存储和维护成本。

## Query Acceleration 和 Materialized View 解决不同瓶颈

Query Acceleration Service 适合大扫描后带高选择性过滤，或需要批量处理较大 DML 的查询。它把部分扫描/过滤工作并行卸载到共享计算资源。可用查询估算实际资格：

~~~sql
SELECT PARSE_JSON(
  SYSTEM$ESTIMATE_QUERY_ACCELERATION('query-id-from-query-history')
);
~~~

也可以从 QUERY_ACCELERATION_ELIGIBLE 视图找出候选查询。即使查询有过滤条件，过滤不够选择性、扫描分区太少或 GROUP BY 基数太高，也可能无法获得收益。Scale Factor 限制可以额外租用的加速资源上限，必须把潜在额外成本纳入预算。

Materialized View 适合经常重复执行的聚合、筛选或排序模式。它只保存定义中的列和行，并由 Snowflake 维护；查询优化器在适用时可重写查询使用它。代价是额外存储和维护计算。若每次报表只读取不同的列或业务窗口，物化视图未必能复用；若只是一次性分析，直接优化 SQL 可能更简单。

## 用访问模式决定方案，不按表大小一刀切

| 查询形态 | 优先验证的选项 | 主要收益与成本 |
| --- | --- | --- |
| 时间范围过滤，数据顺序与时间基本一致 | 微分区剪枝、查询谓词 | 自动能力，无额外维护对象 |
| 多 TB 大表，稳定按日期/地区过滤 | 聚簇键 | 减少无关微分区，但持续消耗维护 Credits |
| 客户 ID 点查或范围查找 | Secondary Index | 高选择性访问；索引维护由 Search Optimization 服务承担 |
| 子串、正则、VARIANT 或空间查询 | Search Optimization | 针对受支持谓词建立搜索路径，有存储和维护成本 |
| 大扫描后只保留少量行 | Query Acceleration | 并行卸载部分计算，可能增加加速 Credits |
| 重复执行同一聚合或固定过滤查询 | Materialized View | 读取预计算结果，增加存储和刷新维护成本 |

## 性能测试要固定条件

先选 5–10 条真实代表性查询，保存 SQL、参数、Warehouse、数据窗口、执行时间、扫描字节、扫描/总分区数和结果行数。每次只改变一种优化；比较时控制 Query Result Cache，避免把缓存命中误认为布局优化收益。

发布后还要看写入成本、重聚簇/搜索维护费用、物化视图维护以及查询总 Credit。一个 SELECT 快了三倍，但每天多花十倍维护成本，不一定是合适的生产方案。

## 常见错误

- 给所有表都定义聚簇键，没有先看表规模和查询选择性。
- 把 Search Optimization、Secondary Index 和聚簇当成同一种索引。
- 忽略 Secondary Index 的覆盖列、键顺序和表类型限制。
- 只比较一次热缓存查询，没有保存固定基线。
- 忽略 INSERT/UPDATE/MERGE 对聚簇和搜索访问路径维护成本的影响。
- 把 Query Acceleration 当成 Warehouse 扩容的免费替代品。

## 自测

1. Snowflake 标准表已经自动微分区，为什么通常不需要再用 DDL 定义日期分区？
2. 一个点查只访问少量客户记录，为什么 Secondary Index 可能比聚簇键更合适？
3. Search Optimization 与 Secondary Index 同属 Search Optimization 服务，它们的查询覆盖和返回数据方式有什么不同？
4. Query Acceleration 对大扫描、低选择性过滤为什么可能没有收益？
5. 为什么聚簇深度变小，还不能证明业务查询一定变快？

## 参考资料

- [Micro-partitions and data clustering](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)
- [Clustering keys and clustered tables](https://docs.snowflake.com/en/user-guide/tables-clustering-keys)
- [Optimizing query performance](https://docs.snowflake.com/en/user-guide/performance-query-options)
- [Search optimization service](https://docs.snowflake.com/en/user-guide/search-optimization-service)
- [Secondary indexes](https://docs.snowflake.com/en/user-guide/search-optimization/secondary-indexes)
- [Query Acceleration Service](https://docs.snowflake.com/en/user-guide/query-acceleration-service)
