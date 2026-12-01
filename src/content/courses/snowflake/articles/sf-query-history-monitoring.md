# Query History 监控与成本异常发现

Snowflake Query History 不只是事故发生后的排查工具。持续分析查询历史，可以发现慢查询趋势、重复调用、失败率变化和成本异常。若只在月底看账单，团队可能已经让一条低效查询运行了数周。

## 实时与长期历史的差异

Information Schema 的 Query History 函数适合较近时间窗口的排查；Account Usage 的历史视图适合更长期分析，但可能存在数据延迟。监控系统要区分“最近活动”和“最终计量”，不能用有刷新延迟的视图做秒级告警。

应根据问题选择数据源：即时故障定位需要较及时的查询记录；月度成本归属需要稳定的历史计量；两者的时间精度和完整性不能混为一谈。

## 建立业务归属维度

按 Query Tag、用户、Role、Warehouse、业务域和应用名称分类。Query Tag 最好由应用或连接层自动设置，避免完全依赖开发者手工输入。标签应有受控字典，确保同一个数据产品不会出现多个拼写。

关注高频重复查询、扫描量异常、排队时间、失败率、超长运行和 Credits。对于 Serverless 服务和存储费用，还需要结合各自计量视图，不能只看 Warehouse 查询历史。

## 异常处置要区分业务量与效率

发现某应用查询次数突增，先确认流量变化是否符合业务预期，再检查是否出现轮询、缓存失效或应用重试风暴。若 Warehouse Credits 增长，要区分业务量增长、单次查询成本上升和并发扩容。

例如查询次数翻倍但单位查询成本不变，可能只是用户量增长；查询次数不变但扫描字节和 Credits 上升，则更可能是 SQL 或数据布局退化。

## 让告警具备业务上下文

单纯告警“查询耗时超过 60 秒”会产生大量无效通知。更好的规则是把查询归属到数据产品或应用，并按基线判断异常，例如某个结算应用的扫描量突然增长三倍，或相同 Query Tag 在短时间内重复执行数百次。

告警消息应附带 Query ID、用户、Role、Warehouse、时间范围和排查入口，避免值班人员再从账户总日志中盲目搜索。

## 场景分析

夜间某应用的查询次数在 20 分钟内增加十倍，Warehouse Credits 随之上升。先按 Query Tag、用户、Role 和 Query ID 检查是否是正常批次，还是应用重试风暴或连接池轮询；再比较单位查询扫描量和执行时间。若只有总次数变化，可能是业务量增长；若单次成本也上升，才进一步检查 SQL 或数据布局退化。

## 自测

1. 是否区分实时查询历史与延迟计量视图？
2. Query Tag 是否由应用自动设置并经过治理？
3. 是否能解释查询次数、单位成本和总 Credits 的变化？
4. 告警是否附带可直接定位的 Query ID 和业务归属？

## 参考资料

- [Query History](https://docs.snowflake.com/en/user-guide/ui-query-history)
- [QUERY_HISTORY Function](https://docs.snowflake.com/en/sql-reference/functions/query_history)
- [Account Usage](https://docs.snowflake.com/en/sql-reference/account-usage)
