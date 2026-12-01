# Dynamic Tables 增量刷新与全量刷新选型

团队把多层 SQL 转换改成 Dynamic Tables，初期刷新很快，来源表变大后刷新时间和 Credits 却持续上升。开发者怀疑 Warehouse 规格太小，却没有先检查刷新模式、查询表达式和依赖变化。Dynamic Table 的成本取决于定义、数据变化和刷新方式，不能只看目标延迟。

## Dynamic Table 如何刷新

Dynamic Table 通过 SELECT 定义目标结果，Snowflake 根据依赖和 TARGET_LAG 安排刷新。系统可能采用 Incremental 或 Full Refresh，具体取决于查询结构和支持范围。不能假设任何 SQL 都能增量执行。

TARGET_LAG 表达目标数据新鲜度，不是固定刷新周期，也不等于严格 SLA。实际刷新时间会受到上游变化、依赖链、资源和刷新能力影响。

## 增量与全量的取舍

增量刷新尝试处理变化部分，适合受支持的查询形态和数据变化模式；全量刷新重新计算完整结果，逻辑更直接，但数据规模增长后可能成本较高。

小表或变化频率低的表，全量刷新可能更简单且成本可控；复杂 Join、窗口或某些不支持增量的表达式，可能导致刷新模式变化。不要为了追求 Incremental 而把 SQL 拆得过度复杂。

## 如何诊断刷新成本上升

查看 Dynamic Table Refresh History、Refresh Mode、刷新时长、输入变化量和目标 Lag。若刷新从 Incremental 转为 Full，检查最近是否新增不支持增量的表达式、复杂 Join 或窗口逻辑。若刷新时间增长但模式未变，进一步检查源表变化量、依赖链和 Warehouse 资源。

不要第一步就盲目扩大 Warehouse。先判断刷新计算量是否因 SQL 结构或上游变化放大。

## 案例：上游小改动导致下游全量重算

团队在 Dynamic Table 定义中增加一个复杂计算，刷新模式变为 Full，多个下游表随之延迟。应先识别是哪一层改变了刷新模式，再评估将复杂计算拆到合适的中间层，或改用其他编排方式。修复后同时观察整条依赖链，而不只是单张表。

## 设计建议

把转换拆成语义清楚的层，减少不必要的全表重算；对高变更数据评估增量能力；对小表或复杂聚合比较全量刷新成本；按业务真正需要的新鲜度设置 TARGET_LAG。依赖链很长时，检查上游延迟是否传导到下游。

## 自测

1. 是否理解 TARGET_LAG 不是固定刷新周期？
2. 是否观察实际 Refresh Mode 和 Refresh History？
3. 刷新变慢是否由 SQL 结构或输入变化引起？
4. 是否把整条依赖链的延迟和成本一起评估？

## 参考资料

- [Dynamic Tables Overview](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview)
- [Refresh Modes](https://docs.snowflake.com/en/user-guide/dynamic-tables/refresh-modes)
- [Monitor Dynamic Tables](https://docs.snowflake.com/en/user-guide/dynamic-tables/monitoring)
