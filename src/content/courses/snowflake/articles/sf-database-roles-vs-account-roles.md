# Database Role 与 Account Role 的边界

数据平台团队希望把某个数据库的读取权限作为一组能力交给不同业务角色。若所有授权都直接使用 Account Role，数据库内部对象结构变化可能要求修改大量外部角色。Database Role 可以把权限封装在数据库范围内，再由账户层角色组合使用。

## 两种 Role 的职责不同

Database Role 用于表达某个数据库内部对象的访问能力，例如读取某个数据产品的 Schema 和表。Account Role 则处于账户层，可以组合 Database Role 和其他账户级权限，例如 Warehouse 使用、用户管理或账户级操作。

二者不能简单互换。需要账户级 Warehouse 使用权或账户管理权限时，仍要使用合适的 Account Role。

## 组合方式

例如 CUSTOMER_DB 内部定义 CUSTOMER_READ、CUSTOMER_STEWARD 等 Database Role，分别封装读取和数据维护权限。账户层的 WEALTH_ANALYST、RISK_ANALYST 再组合所需 Database Role 与 Warehouse 使用权限。

这样数据库内部对象调整时，外部业务角色不必逐个重新授权。Database Role 也可以作为数据产品访问契约，减少跨团队直接管理底层对象 Grant 的复杂度。

## 案例：一个数据库交付给多个业务团队

客户数据平台向财富管理和风险团队提供不同视图。可以分别建立数据库级读取角色，再由账户级业务角色组合。财富管理用户只获得其需要的 Database Role，风险团队则获得另一个受控访问集合。若需要创建 Warehouse 或管理用户，应由账户级角色负责，而不是把这些权限塞进数据库角色。

## 设计时的检查

- Database Role 是否只封装本数据库对象权限？
- Account Role 是否负责账户级资源和操作？
- 角色继承是否形成过宽权限？
- 新增 Schema 或表时是否有 Grant 维护流程？
- 是否通过实际用户身份验证允许和拒绝行为？

## 常见误区

不要把 Database Role 当作一种更安全的超级角色；它只是另一种权限组织方式。也不要因为数据库内部有 Role，就认为账户层权限不再需要治理。角色继承和组合仍可能形成职责分离冲突。

## 自测

1. 是否清楚数据库级与账户级权限的边界？
2. 是否用 Database Role 封装数据产品访问？
3. 是否避免将 Warehouse 或用户管理权限混入数据库角色？
4. 是否测试了组合角色后的实际有效权限？

## 参考资料

- [Database Roles](https://docs.snowflake.com/en/user-guide/security-access-control-overview#database-roles)
- [Access Control Privileges](https://docs.snowflake.com/en/user-guide/security-access-control-privileges)
