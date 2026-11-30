# Managed Access Schema 与授权集中管理

## 为什么对象 Owner 可以绕过团队的授权流程

在普通 Schema 中，对象 Owner 可能有能力管理对象上的授权。多人开发时，这会导致各团队自行向用户授予权限，平台无法保证授权一致。Managed Access Schema 将对象授权管理集中到 Schema Owner 或具有相应管理权限的角色。

## 它改变什么

Managed Access Schema 不会自动让所有用户失去对象访问能力，也不是行级安全功能。它改变的是谁可以管理对象 Grant。对象创建者仍然拥有对象本身的管理职责，但授权决策由受控角色集中处理。

## 适用场景

生产数据产品、敏感数据域和共享 Schema 通常适合集中授权；临时开发 Schema 可能需要更灵活的协作方式。应明确 Schema Owner、授权管理员和对象创建者的职责，避免把所有权限集中到一个无人审计的高权限角色。

## 迁移前检查

盘点现有对象 Grant、Owner、Future Grant 和角色继承；确认谁需要继续管理授权；在测试 Schema 验证新建对象、已有对象和权限变更行为。迁移后监控授权失败和紧急访问请求。

## 场景推演：生产数据中的边界与验证

假设多个数据工程团队在同一客户 Schema 创建表，普通对象 Owner 可能各自授予访问权限，导致安全基线不一致。启用 Managed Access Schema 后，授权决策集中到 Schema Owner 或具备 MANAGE GRANTS 的角色，创建对象的团队不再自行管理对象授权。迁移前应盘点现有 grants、所有者和自动化部署身份，在测试 Schema 验证授权流程，并确保紧急访问与审批路径仍可用。

## 自测

1. Managed Access Schema 管理的是对象数据还是授权决策？
2. 它与 Row Access Policy 的职责有何区别？
3. 启用前为什么要盘点已有 Grant 和 Future Grant？

## 参考资料

- [Managed Access Schemas](https://docs.snowflake.com/en/user-guide/security-access-control-configure#label-managed-access-schemas)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)