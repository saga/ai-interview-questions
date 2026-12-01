# 多租户数据隔离：共享表还是独立 Schema

SaaS 平台把多个金融机构的数据放入同一张 Snowflake 表，并在每行增加 TENANT_ID。开发人员认为所有查询加 WHERE TENANT_ID 就实现隔离。某次新建报表忘记过滤条件，租户 A 看到了租户 B 的数据。多租户隔离要考虑身份、查询路径、策略强制、数据管理、运维和恢复，而不只是一个过滤列。

## 三种常见模型

- **共享表**：通过 Tenant ID 和 Row Access Policy 提供逻辑隔离，资源利用率较高，但策略和测试必须严格；
- **独立 Schema**：租户对象分开，授权和生命周期更容易区分，但对象数量和自动化管理复杂度会上升；
- **独立 Database 或账户**：提供更强的管理边界，但成本、运营和跨租户分析复杂度也更高。

没有一种模型对所有租户最优。高监管、高定制或强数据驻留要求可能需要更强隔离；大量小租户则可能更适合共享模型。

## 共享表必须把过滤放在服务端

不能依赖前端或开发者记得加 WHERE。Row Access Policy 应根据可信会话身份或受控上下文判断租户，身份映射不能由用户自由设置。还要测试 View、CTAS、Unload、共享、Stored Procedure 和动态 SQL 等访问路径。

不要相信客户端传入的 TENANT_ID 就代表用户有权访问该租户。服务端应从可信身份上下文解析用户和租户关系，再让策略在数据访问层强制执行。

## 隔离还涉及运维和恢复

租户隔离影响备份、删除、数据导出和故障恢复。共享表中删除一个租户的数据，需要准确识别其所有派生记录；独立 Schema 则要确保跨租户共享对象不会绕过授权。监控应能按 Tenant 识别查询成本、错误和异常访问。

## 案例：一个报表遗漏租户过滤

某新报表直接查询共享表，没有带 Tenant 条件。若仅依赖应用开发者自律，数据泄露可能发生。Row Access Policy 应在数据层强制过滤，应用仍需做服务端授权，并通过不同租户身份进行负向测试。

## 验收矩阵

使用租户 A/B 两个真实 Role 执行正向和负向测试；扫描所有数据访问入口；尝试遗漏 Tenant 条件的查询；验证共享和导出路径；演练租户删除和恢复。每次新建 View、Procedure 或应用都应进入安全回归范围。

## 场景分析

租户 A 的客户经理通过应用查询客户账户，应用默认传入 TENANT_ID=A。测试人员修改请求参数为 B 后，若服务端直接使用该值，可能读取租户 B 的记录。应从可信身份上下文解析租户和客户经理关系，再让 Row Access Policy 在查询时执行过滤；分别用 A、B 和无授权 Role 测试查询、导出和自定义工具路径，并检查审计记录。

## 自测

1. 是否根据租户规模、监管和定制需求选择隔离模型？
2. Tenant 过滤是否由数据层和可信身份强制？
3. 是否测试所有访问和导出路径？
4. 是否覆盖租户删除、恢复和成本归属？

## 参考资料

- [Row Access Policies](https://docs.snowflake.com/en/user-guide/security-row-intro)
- [Secure Data Sharing](https://docs.snowflake.com/en/user-guide/data-sharing-intro)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
