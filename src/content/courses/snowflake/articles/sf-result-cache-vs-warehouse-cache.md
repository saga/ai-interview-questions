# Result Cache、Warehouse Cache 与本地缓存的区别

## 第二次查询快很多，是 SQL 优化了吗

同一条查询第一次运行 30 秒，第二次只用 0.2 秒。团队认为 SQL 优化成功，实际可能只是命中了结果缓存。缓存能显著改善响应时间，但不同缓存的生命周期、命中条件和成本影响不同。

## 结果缓存与仓库缓存

Result Cache 保存查询结果，在满足复用条件时可以直接返回结果；它不需要重新执行完整查询。Warehouse Cache 是计算仓库本地缓存的数据块，查询仍执行，但可能减少从远端存储读取的数据。两者不是同一机制，也不应把缓存命中当成数据模型优化。

## 为什么缓存可能不命中

查询文本、底层数据变化、权限上下文、函数行为和缓存策略都可能影响复用。对性能基准测试，应查看 Query Profile 和 Query History 的缓存信息。若测试目标是比较 SQL 执行计划，应明确控制缓存条件。

## 设计注意事项

不要为了命中缓存而让业务读取过期结果；先明确数据新鲜度要求。仓库自动暂停可能影响本地缓存保留，恢复后不应假设之前的缓存仍在。对高频报表，可以评估结果复用、物化结果和仓库缓存，但需要比较成本与一致性。

## 自测

1. 第二次查询极快，为什么不能直接认定 SQL 已优化？
2. Result Cache 与 Warehouse Cache 的执行路径有什么区别？
3. 金融报表要求最新数据时，缓存策略应如何与新鲜度要求协调？

## 参考资料

- [Persisted Query Results](https://docs.snowflake.com/en/user-guide/querying-persisted-results)
- [Warehouse Cache](https://docs.snowflake.com/en/user-guide/warehouses-considerations)