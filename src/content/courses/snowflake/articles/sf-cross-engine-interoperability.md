# Iceberg 多引擎互操作与兼容性验证

Snowflake 查询和 Spark 作业读取同一张 Iceberg 表，行数或字段值却出现差异。可能原因包括 Catalog 指向不同 Snapshot、Schema Evolution 支持差异、时间类型转换、分区裁剪或写入提交冲突。双方都宣称“支持 Iceberg”，并不能证明实际版本组合完全兼容。

## 互操作要验证哪些层次

至少记录查询引擎和版本、Catalog 类型和版本、Iceberg Format Version、文件格式和压缩、分区变换、Schema 和字段 ID、删除文件语义、Snapshot 提交和并发写入行为，以及身份、对象存储权限和加密密钥。

不同引擎对规范特性和版本的支持可能不同。应以实际使用的组合和官方支持范围为准。

## 建立兼容性测试矩阵

不要只测试 SELECT。至少覆盖创建表和读取初始数据；追加写入和并发提交；更新、删除及删除文件读取；Schema Evolution，包括新增和重命名字段；Partition Evolution；Snapshot 回滚和历史读取；文件维护和 Snapshot 过期；冲突提交、失败重试和恢复。

每项测试都记录预期结果、实际 Snapshot、数据对账和失败信息。

## 多引擎写入的治理

多引擎共享一张表时，要明确谁是写入 Owner、Catalog 如何协调提交、谁能执行维护、冲突如何重试。若两个引擎未经约定同时修改表，可能出现提交冲突或消费者看到不一致状态。维护任务也应有明确责任人，避免两个系统同时执行 Snapshot 过期或文件清理。

## 案例：Spark 和 Snowflake 看到不同版本

Spark 作业提交了新 Snapshot，Snowflake 查询仍读取旧版本。调查时确认两个引擎连接的 Catalog、元数据刷新行为和提交状态。若它们连接的并非同一 Catalog，或其中一个引擎使用了缓存的旧元数据，读取结果就可能不同。应先建立统一元数据访问路径，再验证提交和刷新行为。

## 生产兼容性矩阵

将引擎名称、版本、Catalog、Iceberg Format Version、支持特性和测试日期写入矩阵。每次升级 Spark、Snowflake 或 Catalog 服务时，重跑关键读写用例。特别关注删除文件、字段重命名、分区演进和并发提交，因为这些能力比简单 SELECT 更容易暴露版本差异。

## 自测

1. 是否记录实际引擎、Catalog 和格式版本？
2. 是否覆盖读写、Schema、Partition 和 Snapshot 操作？
3. 是否明确唯一的元数据维护 Owner？
4. 是否用同一 Snapshot 和业务样本做跨引擎对账？

## 参考资料

- [Snowflake Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Apache Iceberg Specification](https://iceberg.apache.org/spec/)
