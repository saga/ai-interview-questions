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
