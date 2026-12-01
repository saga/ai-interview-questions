# Future Grants 与新增对象授权治理

Schema 中已有几十张表都授予 BI Role SELECT，但新建表后报表突然失败。若每次创建对象都依赖人工授权，容易遗漏；Future Grants 可以让新对象按预设规则获得权限，但它不会自动修复所有历史对象，也不能替代角色和授权治理。

## Future Grants 的作用范围

Future Grants 是针对未来创建对象的授权规则。它适合把数据产品的访问约定纳入部署流程，例如某个分析 Role 对新建表或视图自动获得读取权限。

数据库级和 Schema 级 Future Grants 存在优先级及冲突规则，不能简单认为“越上层越会叠加”。需要按对象类型、创建位置和当前 Snowflake 授权规则验证。不同对象类型也需要分别配置和测试。

## 先明确谁负责授权

生产环境应由受控部署身份创建对象，由专用授权角色管理 Grant。若开发人员以个人身份创建对象，可能造成 Owner 不一致、授权遗漏和审计困难。

Managed Access Schema 可以进一步集中对象 Grant 管理，但它与 Future Grants 解决的问题不同：前者改变谁能管理授权，后者定义未来对象如何获得授权。

## 验收方法

在隔离 Schema 创建新表、视图和其他目标对象，分别用预期 Role 验证访问；同时确认历史对象仍有正确授权。检查 SHOW GRANTS、对象 Owner、数据库级与 Schema 级规则，并验证敏感对象不会因宽泛的 Future Grant 被自动开放。

## 案例：客户 Schema 每周新增几十张表

管理员希望新表自动授予 CUSTOMER_ANALYST 读取权限。Future Grants 可以降低逐表授权遗漏，但必须确认授权作用域、对象创建角色和不同层级规则之间的优先关系。上线前在隔离 Schema 创建测试对象，检查授权结果，并验证敏感表不会被宽泛规则开放。

## 常见误区

- 认为 Future Grants 会自动补齐历史对象；
- 忽略数据库级和 Schema 级授权规则；
- 由开发者临时手工补权限；
- 只测试表而不测试视图等对象类型；
- 未检查对象创建身份和 Managed Access 配置。

## 自测

1. Future Grant 的对象类型和作用域是否明确？
2. 是否测试了新对象和历史对象？
3. 是否使用受控部署身份创建对象？
4. 是否检查了不应自动开放的敏感对象？

## 参考资料

- [Privileges for Future Objects](https://docs.snowflake.com/en/user-guide/security-access-control-configure#label-grant-privileges-future-objects)
- [Managed Access Schemas](https://docs.snowflake.com/en/user-guide/security-access-control-configure#label-managed-access-schemas)
