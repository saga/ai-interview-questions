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

## 多引擎写入时的责任划分

当 Spark 和 Snowflake 都需要写入同一张 Iceberg 表时，必须明确 Catalog 是否支持所需提交协调、哪些引擎负责更新/删除、谁执行 Snapshot 维护，以及冲突时如何重试。若不同引擎使用不兼容的 Catalog 或元数据路径，即使它们都能读取 Parquet，也可能看到不同的当前 Snapshot。先用小规模表验证完整读写闭环，再决定生产 Catalog。
## Catalog 选择实际上是在决定谁是表状态的权威来源

Iceberg 表的当前状态由元数据指向的 Snapshot 决定。若 Snowflake 和 Spark 使用不同 Catalog，或者某个引擎缓存了旧元数据，就可能出现一边看到新数据、一边仍读取旧 Snapshot 的情况。对象存储中的文件相同，并不保证两个引擎看到的表状态相同。

因此要明确 Catalog 的权威来源、元数据提交方式、写入协调、凭证管理和维护责任。若由外部 Catalog 管理，谁能更新表元数据、谁能执行 Snapshot 维护、谁负责处理并发提交冲突，都要写进数据产品运行约定。

## 选型时不要只比较连接是否成功

单引擎读取场景可以优先考虑运维较简单的管理方式；多引擎读写场景则要确认 Catalog 是否被所有引擎支持，以及写入、更新、删除和维护能力是否一致。还要评估 Catalog 服务的可用性、权限模型、元数据备份和恢复、跨区域访问及审计。

一个常见错误是先让 Snowflake 和 Spark 都能查询表，就认为互操作完成。真正的验证应包括：一个引擎写入后，另一个引擎能否看到新 Snapshot；并发写入时是否正确处理冲突；Schema 和 Partition Spec 变化是否被所有消费者理解；维护动作是否影响其他引擎的历史读取。

## 上线前做一次最小端到端验证

准备一张隔离测试表，分别用目标引擎创建/读取、追加写入、更新或删除、修改 Schema，并观察 Catalog 中的 Snapshot 变化。记录每次操作使用的引擎身份、提交时间和 Snapshot ID。测试失败时，先判断是 Catalog 不支持该操作、身份没有写权限，还是引擎版本不兼容。生产环境不要让多个引擎在未约定的情况下同时承担写入和维护责任。
