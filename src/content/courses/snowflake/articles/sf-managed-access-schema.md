# Managed Access Schema 与授权集中管理

在普通 Schema 中，对象 Owner 可能有能力管理对象上的授权。多人开发时，这会导致各团队自行向用户授予权限，平台无法保证授权一致。Managed Access Schema 将对象 Grant 管理集中到 Schema Owner 或具有相应管理权限的角色，适合需要统一授权治理的数据域。

## 它改变什么

Managed Access Schema 不会自动让所有用户失去对象访问能力，也不是行级安全功能。它改变的是谁可以管理对象 Grant。对象创建者仍负责创建和维护对象，但授权决策由受控角色集中处理。

这可以减少对象 Owner 各自授予权限造成的漂移，但也意味着授权管理员需要清楚的责任、审批和审计流程。

## 适用场景

生产数据产品、敏感数据域和共享 Schema 通常适合集中授权；临时开发 Schema 可能需要更灵活的协作方式。应明确 Schema Owner、授权管理员和对象创建者的职责，避免把所有权限集中到一个无人审计的高权限角色。

## 迁移前检查

盘点现有对象 Grant、Owner、Future Grant 和角色继承；确认谁需要继续管理授权；在测试 Schema 验证新建对象、已有对象和权限变更行为。迁移后监控授权失败和紧急访问请求。

## 案例：多个团队共用客户 Schema

多个数据工程团队在同一客户 Schema 创建表。普通对象 Owner 可能各自授予访问权限，导致安全基线不一致。启用 Managed Access Schema 后，授权决策集中到 Schema Owner 或具备 MANAGE GRANTS 的角色，创建对象的团队不再自行管理对象授权。

迁移前应盘点现有 Grant、所有者和自动化部署身份，在测试 Schema 验证授权流程，并确保紧急访问与审批路径仍可用。

## 它与 Row Access Policy 的区别

Managed Access Schema 管理谁可以授予对象权限；Row Access Policy 控制查询时用户能看到哪些行。两者处于不同层次，可以共同使用，但不能互相替代。

## 场景分析

客户数据平台有多个工程团队在同一 Schema 创建表。过去每个对象 Owner 都能自行授予访问，导致新表的 BI Role Grant 不一致。启用 Managed Access Schema 前，先盘点现有 Grant、Future Grant 和对象 Owner；迁移后在测试 Schema 创建新表和视图，分别验证对象创建者与授权管理员的权限，再将审批和紧急授权流程纳入 Runbook。

## 自测

1. 是否清楚对象创建者与授权管理者的职责？
2. 是否盘点已有 Grant 和 Future Grant？
3. 是否有授权管理员的审批和审计流程？
4. 是否将 Managed Access 与行级安全区分开？

## 参考资料

- [Managed Access Schemas](https://docs.snowflake.com/en/user-guide/security-access-control-configure#label-managed-access-schemas)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
