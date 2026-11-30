# Iceberg 多引擎互操作与兼容性验证

## 同一张 Iceberg 表在两个引擎里结果不同，应该查什么

Snowflake 查询与 Spark 作业读取同一张 Iceberg 表，行数或字段值出现差异。可能原因包括 Catalog 指向不同 Snapshot、Schema Evolution 支持差异、时间类型转换、分区裁剪或写入提交冲突。

## 互操作不是“都支持 Iceberg”就结束

不同引擎和 Catalog 版本对 Iceberg 规范、表格式版本、删除文件、Schema 演进、分区变换和维护操作的支持可能不同。要记录实际引擎版本、Catalog 类型、Iceberg format version 和支持特性。

## 建立兼容性测试矩阵

至少覆盖创建、读取、追加写入、更新/删除、Schema Evolution、Partition Evolution、Snapshot 回滚和并发提交。每项测试都记录预期结果、实际 Snapshot 和数据对账结果。

## 生产治理

指定单一元数据协调机制和写入 Owner；避免多个引擎未经约定地执行维护；将升级纳入兼容性测试。若某个引擎不支持某项操作，应通过明确的数据产品契约限制，而不是让失败在生产才暴露。

## 自测

1. 两个引擎查询结果不同，为什么先检查 Snapshot 和 Catalog？
2. 多引擎兼容性测试至少覆盖哪些读写操作？
3. 为什么维护任务也需要明确唯一 Owner？

## 参考资料

- [Snowflake Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Apache Iceberg Specification](https://iceberg.apache.org/spec/)

## 兼容性矩阵的维护

把引擎名称、版本、Catalog、Iceberg Format Version 和测试日期写入矩阵。每次升级 Spark、Snowflake 或 Catalog 服务时，重跑关键读写用例。特别关注删除文件、字段重命名、分区演进和并发提交，因为这些能力比简单 SELECT 更容易暴露版本差异。生产支持范围应以实际验证过的组合为准，而不是只依据产品宣传中的“支持 Iceberg”。
## 互操作测试要覆盖数据语义，不只是能否 SELECT

同一张 Iceberg 表在 Snowflake 和 Spark 中都能查询，仍可能因为 Timestamp 时区、Decimal 精度、NULL 处理、删除文件、Schema 演进或分区裁剪产生差异。对于金融数据，金额精度和时间语义尤其重要：一个引擎将时间戳按 UTC 解释，另一个按本地时区转换，可能导致跨日交易落入不同报表期间。

兼容性矩阵应记录引擎和版本、Catalog、Iceberg Format Version、写入方式和实际验证日期。对每种关键能力分别标记已验证、有限支持或不支持，不能只写一个笼统的“支持 Iceberg”。

## 建立可复现的跨引擎测试集

准备一组包含 Decimal 边界值、时区边界、NULL、重复键、删除/更新、Schema 变化和分区演进的测试数据。由一个引擎写入，另一个引擎读取并对账；再反向执行。比较行数、主键集合、金额总额、时间字段、当前 Snapshot 和删除结果。

并发写入还要单独测试提交冲突和重试行为。不要在未验证 Catalog 协调能力前，让多个引擎同时执行更新或维护。失败时保留 Query ID、Snapshot ID、提交时间和引擎版本，便于定位是元数据可见性、格式兼容还是数据语义问题。

## 将互操作限制写入数据产品契约

若某个引擎不支持特定删除方式或 Schema 变化，应明确限制写入者和消费者，必要时提供只读快照或兼容数据集。生产升级前重跑关键用例，特别是删除文件、字段重命名、分区演进和并发提交。只有验证过的版本组合，才能列为正式支持范围。
