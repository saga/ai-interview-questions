# Iceberg Snapshot、过期与文件维护

Iceberg 通过 Snapshot 表示表在某个时点的状态。执行 DELETE 或 MERGE 后，查询看到的数据已经变化，但旧 Snapshot 仍可能引用先前的数据文件。因此，业务上删除了数据，不代表底层存储会立即释放空间。维护操作需要同时考虑历史读取、消费者、文件引用和数据保留要求。

## Snapshot 为什么重要

Snapshot 让读者能够获得一致的表状态，也支持时间旅行和并发写入管理。一个 Snapshot 会引用相应的 Manifest 和数据文件。新提交通常生成新的元数据关系，而旧版本在过期前仍可能被保留。

保留旧 Snapshot 有价值：支持审计、回滚调查和长时间运行的消费者。但保留过多版本也可能增加元数据和存储成本。

## 区分两类常见维护

- **Snapshot Expiration**：按保留策略移除不再需要的旧 Snapshot 引用，使不再被有效 Snapshot 使用的文件具备后续清理条件；
- **Orphan File Cleanup**：识别未被当前有效元数据引用的孤儿文件并按策略清理，需考虑失败写入、提交延迟和并发操作。

两者不是同一件事，也不能随意缩短保留窗口。清理动作必须遵循表管理方式和受支持的维护接口。

## 维护前的检查

确认业务需要保留多长时间的历史版本，是否有审计或恢复要求；检查是否有长时间运行的查询或外部引擎仍依赖旧 Snapshot；确认维护操作由谁执行、在哪个 Catalog 上执行，以及是否有并发写入。对于外部管理的 Iceberg 表，还要明确 Catalog 和文件清理责任归属。

## 案例：删除历史交易后存储没有下降

数据团队删除了某年度历史交易，当前查询结果不再包含这些记录，但存储量几乎没有变化。调查发现旧 Snapshot 仍在保留窗口内，相关文件仍被历史版本引用。正确做法是先确认保留政策和审计要求，再安排 Snapshot 过期与文件清理，并验证没有消费者依赖这些版本。不能直接在 Bucket 中手工删除看起来“旧”的 Parquet 文件。

## 维护验证

维护前后记录 Snapshot ID、文件数、存储量和执行时间。验证当前 Snapshot 查询结果、保留窗口内的历史读取、并发写入和外部引擎访问。若维护后查询失败，应能定位具体维护批次和元数据变化。

## 场景分析

团队删除了两年前的交易记录，但存储费用没有立即下降。当前查询看不到这些行，并不代表旧 Snapshot 已过期；历史版本可能仍引用相关文件。应先确认审计保留窗口和长时间运行的消费者，再执行 Snapshot Expiration，之后按 Catalog 支持的流程清理孤儿文件。维护前后记录 Snapshot ID、文件数和存储量，不要手工删除 Bucket 中的 Parquet 文件。

## 自测

1. 是否理解 Snapshot 与数据文件的引用关系？
2. 是否区分 Snapshot Expiration 和孤儿文件清理？
3. 是否确认历史读取和审计保留要求？
4. 是否通过 Catalog/受支持工具维护，而非手工删除文件？

## 参考资料

- [Iceberg Table Maintenance](https://docs.snowflake.com/en/user-guide/tables-iceberg-maintenance)
- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
