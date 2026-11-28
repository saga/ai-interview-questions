# 数据管道可观测性：从失败任务追到错误批次

## 为什么“Task 成功”不能代表数据已经可用

凌晨的订单任务显示 SUCCEEDED，BI 报表却仍停留在昨天。另一次任务显示 FAILED，重试后又成功，但报表里的金额翻了一倍。两种现象说明：只看任务状态不够，必须把任务执行、SQL 查询、批次和数据结果关联起来。

生产排障要回答四个问题：哪一次运行出了问题；该运行执行了什么 SQL；输入批次是否完整；下游是否在约定时间内看到了正确结果。Snowflake 已提供任务历史、查询历史、事件表和数据质量检查，剩下的关键是给这些证据建立关联键。

## 从 TASK_HISTORY 找到具体一次执行

先用任务历史表函数查看近期运行。尽量把 Database、Schema、Task 名称和时间范围放在函数参数里，因为这些筛选会在 RESULT_LIMIT 之前应用：

~~~sql
SELECT
  NAME,
  STATE,
  SCHEDULED_TIME,
  QUERY_START_TIME,
  COMPLETED_TIME,
  QUERY_ID,
  GRAPH_RUN_GROUP_ID,
  ATTEMPT_NUMBER,
  ERROR_CODE,
  ERROR_MESSAGE
FROM TABLE(
  INFORMATION_SCHEMA.TASK_HISTORY(
    SCHEDULED_TIME_RANGE_START => DATEADD('hour', -12, CURRENT_TIMESTAMP()),
    SCHEDULED_TIME_RANGE_END => CURRENT_TIMESTAMP(),
    DATABASE_NAME => 'ANALYTICS',
    SCHEMA_NAME => 'PIPELINE',
    TASK_NAME => 'LOAD_ORDERS',
    RESULT_LIMIT => 1000
  )
)
ORDER BY SCHEDULED_TIME DESC;
~~~

TASK_HISTORY 函数最多返回 10,000 行，默认只返回 100 行；函数可查最近七天的已执行任务以及未来八天内的计划执行。长期历史要使用 ACCOUNT_USAGE.TASK_HISTORY 视图。Task Graph 的多次尝试应按 GRAPH_RUN_GROUP_ID 和 ATTEMPT_NUMBER 观察；重试发生时，单独看 RUN_ID 可能不足以唯一标识一次图运行。

## 用 QUERY_ID 关联 SQL 执行

TASK_HISTORY 返回的 QUERY_ID 可以关联 QUERY_HISTORY。这样能看出任务虽然执行成功，但是否扫描了异常多的数据、排队过久或发生了远程 Spill：

~~~sql
SELECT
  t.NAME,
  t.STATE,
  t.SCHEDULED_TIME,
  t.GRAPH_RUN_GROUP_ID,
  t.ATTEMPT_NUMBER,
  q.EXECUTION_STATUS,
  q.TOTAL_ELAPSED_TIME,
  q.QUEUED_OVERLOAD_TIME,
  q.BYTES_SCANNED,
  q.PARTITIONS_SCANNED,
  q.PARTITIONS_TOTAL,
  q.ROWS_INSERTED,
  q.ROWS_UPDATED,
  q.ROWS_DELETED,
  q.ERROR_MESSAGE
FROM SNOWFLAKE.ACCOUNT_USAGE.TASK_HISTORY AS t
LEFT JOIN SNOWFLAKE.ACCOUNT_USAGE.QUERY_HISTORY AS q
  ON q.QUERY_ID = t.QUERY_ID
WHERE t.SCHEDULED_TIME >= DATEADD('day', -1, CURRENT_TIMESTAMP())
  AND t.DATABASE_NAME = 'ANALYTICS'
  AND t.SCHEMA_NAME = 'PIPELINE'
  AND t.NAME = 'LOAD_ORDERS'
ORDER BY t.SCHEDULED_TIME DESC;
~~~

ACCOUNT_USAGE 视图有数据延迟，适合趋势分析和事后复盘。刚发生的故障，先用 INFORMATION_SCHEMA 的近期函数或 Snowsight Query History 定位；不要因为 ACCOUNT_USAGE 尚未出现记录就判断任务没有执行。

## 将任务状态事件送入 Event Table

任务历史适合查看结果和 SQL ID，但事件表能在失败发生时提供事件流。Snowflake 可以按 Task 设置记录等级：

~~~sql
ALTER TASK ANALYTICS.PIPELINE.LOAD_ORDERS
  SET LOG_EVENT_LEVEL = ERROR;
~~~

ERROR 会记录失败任务，INFO 会记录成功和失败任务。也可以在 Database 或 Account 级设置，但不要为了一个关键管道无差别打开全账户 INFO 日志。若没有设置 LOG_EVENT_LEVEL，任务状态事件不会被捕获；该参数针对事件记录，不替代应用日志所用的 LOG_LEVEL。

Task 执行事件写入关联 Database 的 active event table。默认事件视图可从 SNOWFLAKE.TELEMETRY.EVENTS_VIEW 查询。常用字段包括事件时间、Task 名称、执行者、Task ID、事件级别、状态和错误信息。事件日志本身也会产生存储与采集成本，保留策略应和排障需要匹配。

## 质量检查要落在批次和业务口径上

任务完成后，至少要有一张批次审计表记录 batch_id、输入文件清单、预期/实际行数、目标最大业务时间、拒绝行数和结束状态。下游是否可以刷新报表，应由这些结果决定，而不是由 Task 的 SUCCEEDED 决定。

例如订单批次完成后，先检查主键重复和时间水位：

~~~sql
SELECT
  COUNT(*) AS row_count,
  COUNT(DISTINCT ORDER_ID) AS distinct_orders,
  MAX(ORDER_TS) AS latest_order_ts,
  COUNT_IF(ORDER_ID IS NULL) AS null_order_ids
FROM ANALYTICS.CURATED.ORDERS
WHERE BATCH_ID = 'batch-2026-11-28-01';
~~~

Data Metric Function 可以持续测量 NULL、重复或表更新频率；Expectation 把测量值与质量阈值比较，生成通过或违规结果。默认 DMF 调度按小时运行，适合周期性监控，不等于批次提交后的即时门禁。必须在写入后马上拦截的检查，应由 Task 或发布步骤执行明确的对账 SQL。

## 告警要告诉值班人员下一步查什么

Snowflake Alert 可以按固定时间表运行，也可以在 Event Table 有新数据时触发。对 Task 失败事件，可以用 ERROR 级事件创建 on-new-data Alert，再调用通知集成。新数据 Alert 的条件有约束：只查询一个普通表、View 或 Event Table；需要启用 Change Tracking；不能在条件里使用 CTE、JOIN、DML 或存储过程调用。不要把复杂的跨表 SLA 查询硬塞进这种 Alert。

更复杂的 SLA，例如“每日 06:00 前必须到达昨日全部区域数据”，更适合用定时 Alert 查询批次审计表。告警正文应包含管道名、batch_id、失败阶段、最近一次成功运行时间、影响的数据范围、Runbook 链接和责任人。只发一封“Task failed”邮件，仍然要值班人员重新拼证据。

## 一次故障如何走完闭环

订单日报迟到时，先用 TASK_HISTORY 找到图运行组和失败尝试，再用 QUERY_ID 定位 SQL 与耗时；随后检查事件表中的异常信息，读取批次审计表确认输入是否完整。若任务成功但数据水位没有前进，问题属于数据交付而不是执行失败；若重复写入，先检查 batch_id、幂等键和重试逻辑，再决定是否补数。

监控设计至少保留三种不同状态：执行失败、数据质量违规、业务 SLA 违约。三者可以同时发生，但责任人和恢复动作不同。

## 容易误判的地方

- Task 显示 SUCCEEDED，只能说明 SQL/Procedure 没有返回失败，不代表业务结果完整。
- TASK_HISTORY 的近期表函数有时间和行数边界，长期审计要使用 Account Usage 视图。
- ACCOUNT_USAGE 有延迟，不适合单独承担秒级告警。
- Event Table 记录任务状态需要显式设置 LOG_EVENT_LEVEL。
- DMF 默认按小时调度，不能代替批次写入后的即时校验。
- Alert on new data 有 SQL 条件限制，复杂 SLA 应由审计表和定时查询承担。

## 自测

1. 同一个 Task Graph 失败后自动重试两次，为什么应同时保存 GRAPH_RUN_GROUP_ID 和 ATTEMPT_NUMBER？
2. Task 显示 SUCCEEDED，但日报没有更新。你会检查 QUERY_ID、批次水位还是先增加 Warehouse？说明先后顺序。
3. ACCOUNT_USAGE.TASK_HISTORY 暂时没有刚才的运行记录，为什么不能断言 Task 没有执行？
4. LOG_EVENT_LEVEL 与 LOG_LEVEL 的用途有什么区别？
5. 为什么每小时运行的 DMF 不适合充当批次提交后的即时阻断机制？

## 参考资料

- [TASK_HISTORY table function](https://docs.snowflake.com/en/sql-reference/functions/task_history)
- [Monitor events for task executions](https://docs.snowflake.com/en/user-guide/tasks-events)
- [Setting up alerts based on data in Snowflake](https://docs.snowflake.com/en/user-guide/alerts)
- [Introduction to data quality checks](https://docs.snowflake.com/en/user-guide/data-quality-intro)
- [QUERY_HISTORY Account Usage view](https://docs.snowflake.com/en/sql-reference/account-usage/query_history)
