# 增量处理模式：MERGE、Streams 与 Dynamic Tables

订单明细每天新增和更新。团队可以定时执行 MERGE、用 Stream 捕获变更并由 Task 消费，或用 Dynamic Table 声明目标结果。它们都能实现某种增量处理，但控制方式和运维责任不同。选型应从数据变化语义和失败恢复要求开始。

## MERGE：显式控制写入逻辑

MERGE 适合需要明确匹配键、更新条件、删除处理和业务规则的场景。工程师负责维护水位、去重、重跑和并发写入边界。优点是控制明确，缺点是增量状态和调度逻辑需要自行维护。

要特别注意源数据同一业务键出现多条匹配记录时的行为，并在写入前明确如何选择最新版本或聚合冲突事件。

## Stream + Task：变化捕获与任务编排

Stream 跟踪表变化，Task 执行处理。它适合需要显式处理 CDC 记录、按事务消费并编排任务的工作流。必须理解 Stream Offset、事务提交和 Staleness；它不是无限保留的消息队列。

如果消费者停滞超过变更跟踪窗口，恢复可能需要重新建立快照和 CDC 起点。Task 显示成功，也不代表目标数据已完成业务对账。

## Dynamic Tables：声明式结果维护

Dynamic Table 用 SELECT 定义结果和 TARGET_LAG，Snowflake 决定刷新调度和可用刷新模式。它适合 SQL 依赖关系清晰、目标是维护派生数据集的场景。开发者对刷新机制的控制不如手写 Task/MERGE 直接。

TARGET_LAG 是新鲜度目标，不是固定刷新周期。刷新模式可能受查询结构和功能支持范围影响，需要持续检查 Refresh History。

## 选型矩阵

业务逻辑复杂、需要明确删除/审计规则时，优先评估 MERGE；需要捕获变更并触发过程时，评估 Stream + Task；多层 SQL 转换希望声明目标新鲜度时，评估 Dynamic Tables。还要考虑源对象、查询表达式支持、延迟、成本、失败恢复和团队技能。

## 案例：每日持仓增量包含新增、修正和撤销

简单按日期追加会留下旧版本，按账户覆盖又会误删其他证券持仓。应明确业务主键、事件版本和删除语义，使用可重放的 MERGE 或分区重算策略，并把批次水位与幂等键持久化。

验收时重复运行同一批次，比较目标表行数、持仓市值和变更审计记录，结果必须保持一致。

## 自测

1. 是否先定义新增、更新、删除和撤销语义？
2. 是否需要显式控制 CDC 和事务消费？
3. Dynamic Table 的刷新模式和目标延迟是否符合业务要求？
4. 重跑同一批次是否幂等？

## 参考资料

- [MERGE](https://docs.snowflake.com/en/sql-reference/sql/merge)
- [Streams Introduction](https://docs.snowflake.com/en/user-guide/streams-intro)
- [Dynamic Tables](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview)
