# Result Cache、Warehouse Cache 与本地缓存的区别

同一条查询第一次运行 30 秒，第二次只用 0.2 秒。团队认为 SQL 优化成功，实际可能只是命中了结果缓存。缓存能显著改善响应时间，但不同缓存的生命周期、命中条件和成本影响不同。性能分析必须先确认查询到底执行了什么。

## Result Cache 与 Warehouse Cache

Result Cache 保存符合条件的查询结果，在可以复用时直接返回结果，不需要重新执行完整查询。Warehouse Cache 是计算仓库本地缓存的数据块，查询仍会执行，但可能减少从远端存储读取的数据。

两者不是同一机制。结果缓存命中不代表 SQL 执行计划变好了；Warehouse Cache 命中也不代表查询没有计算成本。

## 为什么缓存可能不命中

查询文本、底层数据变化、权限上下文、函数行为和缓存策略都可能影响结果复用。Warehouse 自动暂停和恢复也会影响本地缓存状态。应查看 Query History 和 Query Profile 中的缓存信息，而不是只比较客户端计时。

## 基准测试要先确定目标

如果要衡量用户重复打开同一报表的体验，Result Cache 本身就是产品能力；如果要比较 SQL 执行计划，则需要排除结果缓存命中，并记录 Warehouse Cache 状态。不要为了制造冷缓存而在生产环境随意重启 Warehouse。

更可靠的做法是在隔离测试仓库和固定数据快照上重复执行，并把 Query Profile、缓存命中信息、扫描量和响应时间一起保存。

## 案例：报表第二次运行快，但首次体验仍很差

业务用户每天第一次打开报表都要等待 30 秒，后续刷新很快。结果缓存只能改善重复查询，无法解决每日首次查询慢的问题。应进一步检查 Warehouse 启动、扫描、Join 和查询计划，并判断是否需要调整调度或预热策略。

## 自测

1. 是否区分 Result Cache 和 Warehouse Cache？
2. 测试目标是用户体验还是 SQL 执行效率？
3. 是否记录缓存状态和 Query Profile？
4. 是否避免在生产环境通过重启仓库制造冷缓存？

## 参考资料

- [Persisted Query Results](https://docs.snowflake.com/en/user-guide/querying-persisted-results)
- [Warehouse Cache](https://docs.snowflake.com/en/user-guide/warehouses-considerations)
