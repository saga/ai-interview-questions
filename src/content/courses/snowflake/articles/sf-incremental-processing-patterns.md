# 增量处理模式：MERGE、Streams 与 Dynamic Tables

## 三种方式都能处理变化，为什么不能随意互换

订单明细每天新增和更新。团队可以定时执行 MERGE、用 Stream 捕获变更并由 Task 消费，或用 Dynamic Table 声明目标结果。它们都能实现某种增量处理，但控制方式和运维责任不同。

## MERGE：显式控制写入逻辑

MERGE 适合需要明确匹配键、更新条件、删除处理和业务规则的场景。工程师负责维护水位、去重、重跑和并发写入边界。优点是控制明确，缺点是增量状态和调度逻辑需要自行维护。

## Stream + Task：变化捕获与任务编排

Stream 跟踪表变化，Task 执行处理。它适合需要显式处理 CDC 记录、按事务消费并编排任务的工作流。必须理解 Stream offset、事务提交和 Staleness；它不是无限保留的消息队列。

## Dynamic Tables：声明式结果维护

Dynamic Table 用 SELECT 定义结果和 TARGET_LAG，Snowflake 决定刷新调度和可用刷新模式。它适合 SQL 依赖关系清晰、目标是维护派生数据集的场景。开发者对刷新机制的控制不如手写 Task/MERGE 直接。

## 选型矩阵

业务逻辑复杂、需要明确删除/审计规则时，优先评估 MERGE；需要捕获变更并触发过程时，评估 Stream + Task；多层 SQL 转换希望声明目标新鲜度时，评估 Dynamic Tables。还要考虑源对象、查询表达式支持、延迟、成本、失败恢复和团队技能。

## 场景推演：生产数据中的边界与验证

假设每日持仓增量同时包含新增、修正和撤销事件，简单地按日期追加会留下旧版本，按账户覆盖又会误删其他证券持仓。应明确业务主键、事件版本和删除语义，使用可重放的 MERGE 或分区重算策略，并把批次水位与幂等键持久化。验收时重复运行同一批次，比较目标表行数、持仓市值和变更审计记录，结果必须保持一致。

## 自测

1. 需要在更新前执行复杂业务校验，为什么 MERGE 可能更合适？
2. Stream SELECT 后 offset 不推进会对处理流程产生什么影响？
3. Dynamic Tables 的声明式优势对应哪些控制权的让渡？

## 参考资料

- [MERGE](https://docs.snowflake.com/en/sql-reference/sql/merge)
- [Streams Introduction](https://docs.snowflake.com/en/user-guide/streams-intro)
- [Dynamic Tables](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview)