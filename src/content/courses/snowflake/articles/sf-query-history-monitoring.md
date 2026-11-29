# Query History 监控与成本异常发现

## 月底才发现某条查询每天运行几千次

Snowflake Query History 能帮助分析 SQL 执行、用户、Role、Warehouse、耗时和状态。若只在事故发生时手工打开 Snowsight，团队很难发现慢查询趋势、重复查询和成本异常。

## 实时与长期历史的差异

Information Schema 的 Query History 函数适合较近时间窗口；Account Usage 的历史视图适合更长期分析，但可能有数据延迟。监控系统要区分“最近活动”与“最终计量”，不能用延迟视图做秒级告警。

## 建立监控维度

按 Query Tag、用户、Role、Warehouse、业务域和应用名称分类。关注高频重复查询、扫描量异常、排队时间、失败率、超长运行和 credits。Query Tag 应由应用或连接层设置，不能完全依赖开发者手工输入。

## 异常处置

发现某应用查询次数突增，先确认流量变化是否符合业务预期；再检查是否出现轮询、缓存失效或应用重试风暴。若 Warehouse credits 增长，区分业务量增长、单次查询成本上升和并发扩容。

## 自测

1. 为什么 Account Usage 不适合所有实时告警？
2. Query Tag 如何帮助把 SQL 映射到业务应用？
3. 查询次数增加但单位查询成本不变，应该如何解释成本变化？

## 参考资料

- [Query History](https://docs.snowflake.com/en/user-guide/ui-query-history)
- [QUERY_HISTORY Function](https://docs.snowflake.com/en/sql-reference/functions/query_history)
- [Account Usage](https://docs.snowflake.com/en/sql-reference/account-usage)

## 让告警具备业务上下文

单纯告警“查询耗时超过 60 秒”会产生大量无效通知。更好的规则是把查询归属到数据产品或应用，并按基线判断异常，例如某个结算应用的扫描量突然增长三倍，或相同 Query Tag 在短时间内重复执行数百次。告警消息应附带 Query ID、用户、Role、Warehouse、时间范围和排查入口，避免值班人员再从账户总日志中盲目搜索。
