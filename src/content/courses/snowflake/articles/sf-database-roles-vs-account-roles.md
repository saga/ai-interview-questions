# Database Role 与 Account Role 的边界

## 一个数据库要交付给多个环境，权限如何保持封装

数据平台团队希望把某个数据库的读取权限作为一组能力交给不同业务角色。若所有授权都直接使用 Account Role，数据库内部对象结构变化可能要求修改大量外部角色。

Database Role 将权限封装在数据库范围内，适合表达该数据库内部对象访问能力；Account Role 可在账户层组合多个数据库角色和其他账户级权限。

## 组合方式

可以为数据产品创建 Database Role，例如 CUSTOMER_READ，在数据库内部授予 Schema 和对象权限，再将 Database Role 授予业务 Account Role。业务用户只需获得 Account Role，不必直接管理数据库内部每个对象的 Grant。

## 边界和注意事项

Database Role 不能替代账户级管理权限，也不能在任意场景中与 Account Role 互换。跨数据库访问和账户级操作仍需要合适的 Account Role。设计前应核对当前对象权限和角色继承支持范围。

## 自测

1. Database Role 为什么适合封装单个数据库的数据访问能力？
2. 需要账户级 Warehouse 使用权限时，Database Role 能否单独承担？
3. 如何把数据库内部权限交付给多个业务角色而不暴露所有对象细节？

## 参考资料

- [Database Roles](https://docs.snowflake.com/en/user-guide/security-access-control-overview#database-roles)
- [Access Control Privileges](https://docs.snowflake.com/en/user-guide/security-access-control-privileges)

## 一个数据库交付给多个业务团队的例子

CUSTOMER_DB 内部可以定义 CUSTOMER_READ、CUSTOMER_STEWARD 等 Database Role，分别封装读取和数据维护权限。账户层的 WEALTH_ANALYST、RISK_ANALYST 再组合所需 Database Role 与 Warehouse 使用权限。这样数据库内部对象调整时，外部业务角色不必逐个重新授权。需要创建 Warehouse、管理用户或执行账户级操作时，仍应由 Account Role 承担，不要把 Database Role 当作账户管理员身份。
