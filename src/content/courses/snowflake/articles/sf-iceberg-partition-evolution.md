# Iceberg Partition Evolution 与查询裁剪

## 分区策略变化后，为什么旧文件仍能被查询

传统数据湖常把分区路径当成目录结构的一部分，变更分区策略往往需要重写数据。Iceberg 使用 Partition Spec 和元数据描述分区，允许表在演进过程中保留旧分区布局，同时让新写入采用新策略。

## 分区不是业务字段的复制

Iceberg 支持对字段进行分区变换，例如按日期截断或桶化。查询引擎利用元数据进行裁剪。不同 Snapshot 可能引用不同 Partition Spec，读取时需要遵循表元数据，而不是假设所有文件路径格式一致。

## 演进时的验证

改变分区策略前，先分析查询过滤模式、文件大小、数据分布和下游引擎支持。变更后检查新旧文件是否可共同读取、查询计划是否裁剪、写入是否产生小文件。不要仅凭目录路径判断分区是否正确。

## 自测

1. Iceberg Partition Evolution 为什么不要求立刻重写所有历史文件？
2. 查询引擎如何利用 Partition Spec 和元数据进行裁剪？
3. 分区变更后需要验证哪些跨引擎行为？

## 参考资料

- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Apache Iceberg Documentation](https://iceberg.apache.org/docs/latest/evolution/)

## 迁移前后的性能验证

分区演进后，旧 Snapshot 仍可能包含旧 Partition Spec，新数据使用新规则。测试时应分别查询只命中新数据、只命中历史数据和跨越演进时间的范围，检查扫描文件数和结果完整性。若某个引擎只正确读取其中一种布局，说明互操作能力不足，不能直接切换生产消费者。


## 上线验收补充

分区变更上线后应把新旧 Snapshot 的查询计划保存为基线，并检查跨越变更日期的报表是否出现漏数或重复。

上线后应继续观察新写入文件的分布，避免小文件问题随时间重新出现。
