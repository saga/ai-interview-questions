# Iceberg Catalog 选择与元数据责任

Iceberg 表的数据文件可能位于对象存储，但查询引擎仍需要知道当前 Snapshot、Schema、Partition Spec 和 Manifest 在哪里。Catalog 负责协调表名与当前元数据位置，也参与表创建、提交和并发写入。因此，Catalog 选择不仅是连接配置，更决定了元数据控制权和运行责任。

## 为什么只有 Parquet 文件还不够

假设 Bucket 中存在一批 Parquet 文件。引擎可以读取文件格式，却无法仅凭文件目录可靠判断哪些文件属于当前表、哪个 Snapshot 是最新、Schema 如何演进、删除文件是否仍被历史版本引用。Iceberg 元数据描述了这些信息，Catalog 则帮助读写引擎定位并协调当前元数据。

## Snowflake Catalog 与外部 Catalog

Snowflake-managed Iceberg Table 使用 Snowflake 管理相应表元数据；外部 Catalog 模式则由受支持的外部目录服务管理元数据。实际支持能力、写入边界和配置要求取决于目标表类型、Snowflake 功能和 Catalog 实现。

若主要由 Snowflake 消费，Snowflake 管理模式可能减少外部组件和运维负担；若 Spark、Trino 等多个引擎需要共享并参与写入，外部 Catalog 可能更符合现有 Lakehouse 架构，但需要明确并发提交、权限和维护责任。

不能把“数据文件在 S3”误认为 Catalog 一定是 AWS Glue，也不能认为所有 Iceberg 表都能在不同引擎间无条件读写。

## 选型前需要回答的问题

- 哪些引擎需要读取，哪些引擎需要写入？
- 谁负责提交 Snapshot 和处理并发冲突？
- Catalog 服务由谁运营，故障时如何恢复？
- Snowflake Role、Catalog 权限和对象存储 IAM 如何协同？
- Schema Evolution、Partition Evolution 和维护操作由谁执行？
- 数据删除、Snapshot 过期和孤儿文件清理由谁负责？

## 案例：Snowflake 和 Spark 看到不同版本

Spark 作业提交了新 Snapshot，Snowflake 查询仍读取旧版本。排查时应确认两个引擎是否连接到同一个 Catalog、元数据刷新行为、提交是否成功，以及是否存在不兼容的 Catalog 或缓存配置。只验证两边都能读取 Parquet 文件是不够的，必须验证它们看到的是同一个当前表状态。

## 多引擎写入的验收

先用小规模测试表验证创建、追加、更新、删除、并发写入、Schema 变更和 Snapshot 维护。记录每个引擎使用的身份、Catalog、版本和提交结果。确认冲突如何报告、失败如何重试，以及哪些维护动作由唯一 Owner 执行。

## 场景分析

Spark 成功提交了新 Snapshot，Snowflake 仍然读取旧版本。排查时先确认两边是否连接同一个 Catalog，再核对提交结果、元数据刷新和缓存行为。若两个引擎实际使用不同 Catalog，即使它们读取相同 Bucket 中的 Parquet 文件，也不代表看到同一个表状态。应在测试表验证追加、更新、删除和 Snapshot 提交，再决定生产 Catalog 方案。

## 自测

1. 是否区分数据文件、Iceberg 元数据和 Catalog？
2. 是否明确多引擎读写和并发提交责任？
3. 是否验证各引擎看到相同的当前 Snapshot？
4. 是否指定 Schema、Snapshot 和文件维护的 Owner？

## 参考资料

- [Apache Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Iceberg Tables Overview](https://docs.snowflake.com/en/user-guide/tables-iceberg-overview)
