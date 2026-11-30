# Dynamic Tables 增量刷新与全量刷新选型

## 为什么一张 Dynamic Table 的刷新成本突然上升

团队把多层 SQL 转换改成 Dynamic Tables，初期刷新很快，后来源表变大，刷新时间和 credits 上升。开发者怀疑仓库规格太小，却没有先检查刷新模式、查询表达式和依赖变化。

Dynamic Tables 用 SELECT 定义目标结果，由 Snowflake 根据依赖和 TARGET_LAG 安排刷新。系统可能选择增量或全量刷新，具体能力取决于查询结构和支持范围。不能假设任何 SQL 都能增量执行。

## 增量刷新与全量刷新

增量刷新尝试处理变化部分，适合支持的查询形态和数据变化模式；全量刷新重新计算完整结果，逻辑更直观但数据规模增长后成本可能更高。TARGET_LAG 是新鲜度目标，不是固定的执行周期或严格 SLA。

## 如何排查

查看 Dynamic Table 的 Refresh History、Refresh Mode、刷新时长、输入变化量和目标 Lag。若从 Incremental 转为 Full，检查是否新增了不支持增量的表达式、复杂 Join 或窗口逻辑。不要先盲目扩大 Warehouse；先判断刷新计算量是否因 SQL 结构变化而放大。

## 设计建议

把转换拆成语义清楚的层，减少不必要的全表重算；对高变更数据评估增量能力；对小表或复杂聚合比较全量刷新成本；设置目标延迟时考虑业务真正需要的新鲜度。若依赖链很长，应检查上游刷新延迟是否传导到下游。

## 自测

1. TARGET_LAG 为什么不是固定刷新周期的承诺？
2. Dynamic Table 刷新从 Incremental 变成 Full，先检查哪些证据？
3. 小表全量刷新有时为什么比复杂增量链更合理？

## 参考资料

- [Dynamic Tables Overview](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview)
- [Refresh Modes](https://docs.snowflake.com/en/user-guide/dynamic-tables/refresh-modes)
- [Monitor Dynamic Tables](https://docs.snowflake.com/en/user-guide/dynamic-tables/monitoring)