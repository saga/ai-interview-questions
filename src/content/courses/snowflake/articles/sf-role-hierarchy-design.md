# Role Hierarchy 与最小权限设计

## 为什么给用户授予多个角色会越来越难管理

企业账户中有分析师、数据工程师、审计员、应用服务和平台管理员。若每个用户都直接获得大量对象权限，调岗、离职和审计都会变得困难。Snowflake RBAC 通过 Role 和 Grant 组织权限，但角色结构需要清楚表达职责。

## 角色分层

建议区分功能角色（如读取客户数据、执行 ELT、查看审计）、业务角色（如财富分析师）和用户身份。通过角色继承组合权限，避免每个用户直接持有所有对象授权。高权限管理角色应独立，并采用受控激活和职责分离。

## 最小权限不是角色越少越好

角色过少会造成权限过宽；角色过多则增加管理复杂度。按业务操作和数据边界划分，确保一个 Role 的权限可以用一句话解释。对生产写入、策略管理和数据读取分别授权，避免开发人员为了方便拥有 ACCOUNTADMIN。

## 验收

定期导出 Grant 清单，识别孤儿角色、过度授权、直接授予用户的权限和跨域访问。使用实际用户与 Role 验证正向和负向场景。角色继承后要检查有效权限，不只看单个 Role 的 Grant。

## 自测

1. 为什么业务角色和功能角色可以分层？
2. Role 继承后，如何验证用户实际拥有的权限？
3. 哪些生产操作应与日常数据读取分离？

## 参考资料

- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
- [Overview of Access Control Privileges](https://docs.snowflake.com/en/user-guide/security-access-control-privileges)