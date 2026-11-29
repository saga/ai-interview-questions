# Iceberg Snapshot、过期与文件维护

## 删除一批数据后，存储为什么没有立即下降

Iceberg 通过 Snapshot 记录表在某个时点的状态。写入和删除可能生成新文件或新元数据，旧 Snapshot 仍可能引用旧文件。只有在满足保留策略并执行相应维护后，过期文件才可能被清理。

## Snapshot 的意义

Snapshot 支持时间旅行和一致性读取。维护时要考虑消费者是否仍在读取旧版本、外部引擎是否有长时间运行任务，以及保留策略是否满足审计和恢复要求。

## 维护工作

评估 Snapshot Expiration、孤儿文件清理和数据文件压缩。每项操作都可能影响历史读取或尚未完成的消费者。对外部 Catalog 和存储路径，维护权限及执行主体也要确认。

## 验收

记录维护前后的 Snapshot 数、文件数、存储量和查询结果；验证保留窗口内历史读取仍符合预期；确认未删除仍被有效 Snapshot 引用的数据文件。

## 自测

1. 删除数据后为什么旧文件可能仍存在？
2. Snapshot Expiration 与孤儿文件清理有什么区别？
3. 为什么维护前要确认消费者的历史读取需求？

## 参考资料

- [Iceberg Table Maintenance](https://docs.snowflake.com/en/user-guide/tables-iceberg-maintenance)
- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)

## 维护窗口与保留策略

Snapshot 过期前要确认是否有长时间运行的查询、下游引擎或审计任务仍依赖旧版本。孤儿文件清理也要考虑失败写入和提交延迟，避免删除尚未被 Catalog 正式引用的文件。维护策略应按表的重要性、更新频率和历史查询需求制定，并在执行后验证当前 Snapshot 和保留窗口内的历史读取。


## 补充检查

在维护前后保存 Snapshot ID、文件清单和执行时间，发生异常时可以定位维护动作影响了哪个版本。
