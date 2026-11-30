# 多租户数据隔离：共享表还是独立 Schema

## 为什么把 Tenant ID 放进表里还不够

SaaS 平台把多个金融机构的数据放入同一张 Snowflake 表，并在每行增加 TENANT_ID。开发人员认为所有查询加 WHERE TENANT_ID 就实现隔离。某次新建报表忘记过滤条件，租户 A 看到了租户 B 的数据。

多租户隔离要考虑身份、查询路径、策略强制、数据管理、运维和恢复，而不只是一个过滤列。

## 三种常见模型

共享表通过 Tenant ID 和 Row Access Policy 提供逻辑隔离，资源利用率较高，但策略和测试必须严格；独立 Schema 将租户对象分开，授权和生命周期更容易区分，但对象数量增长；独立 Database 或账户提供更强管理边界，成本和运维复杂度也更高。

没有一种模型对所有租户都最优。高监管、高定制或强数据驻留要求可能需要更强隔离；大量小租户则可能更适合共享模型。

## 共享表必须把过滤放在服务端

不能依赖前端或开发者记得加 WHERE。Row Access Policy 应根据可信会话身份或受控上下文判断租户，身份映射不能由用户自由设置。还要测试视图、CTAS、Unload、共享、Stored Procedure 和动态 SQL 等路径。

## 运维与恢复

租户隔离也影响备份、删除、数据导出和故障恢复。共享表中删除一个租户的数据需要准确识别其所有派生记录；独立 Schema 则要确保跨租户共享对象不会绕过授权。监控应能按 Tenant 识别查询成本、错误和异常访问。

## 验收

用租户 A/B 两个真实 Role 执行正向和负向测试；对所有数据访问入口进行扫描；尝试遗漏 Tenant 条件的查询；验证数据共享和导出路径；演练租户删除和恢复。

## 自测

1. 为什么 Tenant ID 加 WHERE 条件不构成可靠的安全边界？
2. 什么情况下独立 Database 比共享表更合理？
3. 多租户设计为什么必须包含删除、导出和恢复测试？

## 参考资料

- [Row Access Policies](https://docs.snowflake.com/en/user-guide/security-row-intro)
- [Secure Data Sharing](https://docs.snowflake.com/en/user-guide/data-sharing-intro)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)