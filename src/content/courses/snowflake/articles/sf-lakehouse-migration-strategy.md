# 从传统数据湖迁移到 Snowflake Iceberg

## 迁移不只是把 Parquet 文件换一个表名

企业已有 S3 数据湖，Spark 作业写 Parquet，多个 BI 工具读取。迁移到 Snowflake Iceberg 后，团队还要决定 Catalog、写入责任、元数据维护、权限和跨引擎兼容。文件仍是 Parquet，不代表整个系统无需改变。

## 先盘点现状

列出表数量、数据量、分区、Schema、Snapshot/版本机制、写入引擎、读取引擎、权限、生命周期和 SLA。识别哪些表只读、哪些多引擎写入、哪些包含敏感数据。

## 迁移路径

可以先从只读分析表试点，验证 Catalog 和查询性能；再迁移写入链路和维护作业；最后迁移数据产品和消费者。对关键财务数据保留并行验证期，比较行数、金额、时间语义和历史 Snapshot。

## 回滚设计

保留原始数据和元数据备份，定义切换点和写入冻结窗口。双写期间要解决冲突和重复；切换后回滚也必须考虑新写入如何回灌旧系统。

## 自测

1. 为什么 Parquet 文件格式相同仍然不能保证迁移兼容？
2. 多引擎写入的表应先验证哪些能力？
3. 双写迁移如何避免数据分叉？

## 参考资料

- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Apache Iceberg Documentation](https://iceberg.apache.org/docs/latest/)