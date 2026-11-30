# Access History 与数据访问审计

## 学习目标
能够结合 Query History、Access History、登录和授权证据开展可复核的数据访问调查。

## 业务场景
安全团队发现某外部分析角色访问客户交易数据。Query History 能定位 SQL、执行时间和状态，但调查还需要知道查询读取了哪些对象和列、数据是否写入其他对象，以及访问主体使用了什么 Role。

## 不同日志回答不同问题
Query History 说明 SQL 何时执行、耗时和状态；Access History 说明查询涉及的直接对象、基础对象和修改对象；Login History 说明身份认证活动；Grant 与 Policy 变更记录说明权限如何变化。Access History 不能自动说明访问是否具有合法业务目的，也不是完整的跨系统审计平台。

## 查询访问证据
可从 Account Usage 的 ACCESS_HISTORY 开始：

~~~sql
SELECT QUERY_ID, QUERY_START_TIME, USER_NAME,
       DIRECT_OBJECTS_ACCESSED, BASE_OBJECTS_ACCESSED,
       OBJECTS_MODIFIED
FROM SNOWFLAKE.ACCOUNT_USAGE.ACCESS_HISTORY
WHERE QUERY_START_TIME >= DATEADD('day', -7, CURRENT_TIMESTAMP())
ORDER BY QUERY_START_TIME DESC;
~~~

Account Usage 视图可能存在数据延迟，保留周期和字段权限也需按当前文档确认。调查刚发生时，不要假设历史视图已经完整更新。

## 建立可复核的调查链
从告警取得时间窗口、用户和疑似对象；用 Login History 确认身份和来源；用 Query History 找 Query ID、SQL、Role 和 Warehouse；用 Access History 追踪对象读写；检查当时的 Role Grant、Tag 和 Policy；最后与业务 Entitlement、工单和审批记录核对访问目的。

数据离开 Snowflake 后，还要结合云审计、对象存储访问日志、下游应用日志和导出记录。Snowflake 内部对象关系不等于完整的企业数据血缘。

## 证据保存与职责边界
审计日志应有保留、访问和导出策略。调查角色只应具备必要权限，不应为了方便给所有开发人员开放广泛 Account Usage 权限。高风险导出和权限变更还应接入 SIEM，并保留 Query ID、时间戳、执行人和证据导出记录。

## 自测
1. Query History 显示用户执行 SELECT，Access History 补充了哪些证据？
2. Access History 发现用户读取账户表，为什么仍不能证明访问有合法业务目的？
3. 数据卸载到对象存储后，调查链还需要哪些日志？

## 参考资料
- [Access History](https://docs.snowflake.com/en/user-guide/access-history)
- [Query History](https://docs.snowflake.com/en/user-guide/ui-query-history)