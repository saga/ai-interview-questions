# Iceberg Schema Evolution 与字段标识

## 列重命名后，旧数据为什么仍然能正确读取

Iceberg 使用字段 ID 管理 Schema 演进。列重命名与传统按列位置读取的文件格式不同，读取依赖字段标识和元数据，而不是仅凭列名或列顺序。跨引擎实现仍需验证兼容性。

## 变更类型

常见 Schema 演进包括增加列、删除列、重命名列和调整类型。每种操作对旧文件、旧 Snapshot 和下游引擎的影响不同。类型提升是否支持也有明确规则，不能认为任何转换都安全。

## 工程实践

将 Schema 变更纳入版本控制和发布流程；在候选表验证旧 Snapshot、新 Snapshot 和多引擎查询；对消费者发布契约变更通知。避免直接修改外部元数据或手工删除文件。

## 自测

1. Iceberg 字段 ID 为什么比列位置更适合支持 Schema Evolution？
2. 列重命名是否意味着所有旧查询都能自动兼容？
3. 如何验证多个查询引擎对 Schema 变更的理解一致？

## 参考资料

- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Apache Iceberg Schema Evolution](https://iceberg.apache.org/docs/latest/evolution/)

## 对消费者发布 Schema 契约

字段重命名和类型提升会影响 SQL、BI 和应用映射。发布前应列出旧字段到新字段的对应关系，确认旧消费者是否仍能读取历史 Snapshot，并提供兼容 View 或迁移窗口。不要直接在外部元数据中手工改字段名；所有变更都应通过 Catalog 和受支持的写入工具提交。


## 上线验收补充

对关键字段应同时验证 Snowflake、Spark 和 BI 层的数据类型映射，尤其是 Decimal 精度、Timestamp 时区和 Nullable 行为。

对外契约应同步更新，并为旧消费者保留明确的兼容期限。
