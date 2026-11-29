# Iceberg Catalog 选择与元数据责任

## 表数据在对象存储里，为什么查询引擎仍然找不到表

Apache Iceberg 把表元数据和数据文件分开管理。查询引擎不仅要能读取 Parquet 文件，还需要知道当前表快照、Schema、Partition Spec 和 Manifest。Catalog 负责协调表名与当前元数据位置，因此 Catalog 选择是 Lakehouse 架构的核心决策。

## Snowflake Catalog 与外部 Catalog

Snowflake-managed Iceberg Table 使用 Snowflake 作为 Catalog 管理表元数据；外部 Catalog 则可能由 AWS Glue、对象存储目录或其他受支持服务管理。选择影响谁负责提交、并发写入、权限和元数据生命周期。不能把“数据文件在 S3”误认为“Catalog 一定是 Glue”。

## 选型依据

评估是否需要多个引擎读写、现有 Catalog 生态、写入并发、元数据管理责任、访问权限和恢复机制。若只有 Snowflake 消费且希望简化运营，Snowflake Catalog 可能更直接；若多引擎共享同一表，外部 Catalog 可能更符合架构需求，但需要处理跨引擎一致性。

## 自测

1. Iceberg 表为什么不仅需要 Parquet 文件，还需要 Catalog？
2. Catalog 选择如何影响写入和权限责任？
3. 多引擎读写时需要验证哪些兼容性？

## 参考资料

- [Apache Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Iceberg Tables Overview](https://docs.snowflake.com/en/user-guide/tables-iceberg-overview)