# Access History 与数据访问审计

安全团队发现某外部分析角色访问客户交易数据。Query History 能定位 SQL、执行时间和状态，但调查还需要知道查询读取了哪些对象和列、数据是否写入其他对象，以及访问主体使用了什么 Role。Access History 是调查证据链的一部分，不是完整的企业审计平台。

## 不同日志回答不同问题

- **Query History**：SQL 何时执行、耗时、状态、用户、Role 和 Warehouse；
- **Access History**：查询涉及的直接对象、基础对象和修改对象；
- **Login History**：身份认证活动和登录来源；
- **Grant / Policy 变更记录**：权限如何变化、何时生效。

Access History 不能自动说明访问是否具有合法业务目的，也不能覆盖数据离开 Snowflake 后的所有访问行为。

## 从告警建立调查链

从告警取得时间窗口、用户和疑似对象；用 Login History 确认身份和来源；用 Query History 找 Query ID、SQL、Role 和 Warehouse；用 Access History 追踪对象读写；检查当时的 Role Grant、Tag 和 Policy；最后与业务 Entitlement、工单和审批记录核对访问目的。

可以从 Account Usage 的 ACCESS_HISTORY 开始，按时间窗口筛选并关联 Query ID。Account Usage 视图可能存在数据延迟，保留周期和字段权限也需按当前文档确认。调查刚发生时，不要假设历史视图已经完整更新。

## 数据离开 Snowflake 后的证据

若数据被卸载到对象存储、复制到其他账户或通过应用 API 返回，还要结合云审计、对象存储访问日志、下游应用日志和导出记录。Snowflake 内部对象关系不等于完整的跨系统数据血缘。

## 证据保存与职责边界

审计日志应有保留、访问和导出策略。调查角色只应具备必要权限，不应为了方便给所有开发人员开放广泛 Account Usage 权限。高风险导出和权限变更还应接入 SIEM，并保留 Query ID、时间戳、执行人和证据导出记录。

调查报告应区分已确认事实、合理推断和未能证明的事项。访问记录本身不一定证明恶意行为，仍需结合业务目的和授权背景判断。

## 自测

1. 是否能关联登录、查询、对象访问和权限变更？
2. 是否区分技术访问证据与合法业务目的？
3. 数据卸载后是否继续追踪云和应用日志？
4. 审计证据是否有访问、保留和导出控制？

## 参考资料

- [Access History](https://docs.snowflake.com/en/user-guide/access-history)
- [Query History](https://docs.snowflake.com/en/user-guide/ui-query-history)
