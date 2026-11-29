# Iceberg 并发写入与 Commit 冲突

## 两个引擎同时写表，为什么其中一个提交失败

Snowflake 与外部 Spark 作业同时更新同一 Iceberg 表。两个写入者读取同一个当前 Snapshot，各自生成新文件并尝试提交新元数据。若 Catalog 的提交协调不允许两者同时基于旧版本成功，后提交者可能遇到冲突。

## 乐观并发控制

Iceberg 写入通常基于当前元数据版本构建变更，再提交新版本。提交时若发现基线已变化，需要按操作类型重新验证、重试或失败。具体行为依赖 Catalog 和写入引擎实现。

## 设计控制

明确谁负责写入哪些表；避免多个管道无协调地更新同一目标；为重试设计幂等和冲突退避；对更新/删除操作验证读写冲突范围。不要简单地无限重试，可能造成资源浪费和重复业务效果。

## 诊断证据

保存 Snapshot ID、提交时间、写入引擎、操作类型和冲突信息。比较冲突前后的 Snapshot 与数据范围，判断是正常并发冲突还是元数据/权限问题。

## 自测

1. 两个写入者基于同一旧 Snapshot 提交，为什么可能冲突？
2. 为什么重试必须考虑幂等？
3. 多引擎共享写入前应先约定哪些责任？

## 参考资料

- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [Apache Iceberg Reliability](https://iceberg.apache.org/docs/latest/reliability/)

## 冲突重试与数据正确性

遇到 Commit Conflict 时，先确认失败操作是否已经写出文件、是否提交了 Snapshot，以及重试会不会重复追加业务事件。对追加型数据，可用稳定事件 ID 做去重；对更新/删除，应在重试前重新读取最新 Snapshot 并重新验证变更范围。无限重试只会增加成本，且可能掩盖两个写入者缺少协调的问题。
