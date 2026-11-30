# Future Grants 与新增对象授权治理

## 新建表后，为什么 BI 用户突然读不到数据

Schema 中已有几十张表都授予 BI Role SELECT，但新建表没有权限，报表失败。若每次创建对象都依赖人工授权，容易遗漏；Future Grants 可以让新对象按预设规则获得权限。

## Future Grants 的适用边界

Future Grants 是针对未来创建对象的授权规则，不会自动补齐所有历史对象。数据库级和 Schema 级授权存在优先级及冲突规则，不能简单认为“越上层越会叠加”。需要按对象类型、创建位置和当前 Snowflake 授权规则验证。

## 设计与部署

把授权规则纳入数据库迁移和环境初始化。由专用 Owner/部署角色创建对象，避免对象创建者身份变化导致权限不一致。对生产 Schema 使用受控授权模式，明确谁可以授予权限。

## 验收

在测试 Schema 创建新表、视图和 Stage，分别用目标 Role 验证访问；同时确认历史对象仍有正确授权。修改 Future Grant 前，先检查现有 Grant 和对象所有权。

## 常见误区

认为 Future Grants 会自动修复旧对象；忽略数据库级和 Schema 级授权冲突；由开发者临时手工补权限；只测试表而不测试视图等对象类型。

## 场景推演：生产数据中的边界与验证

假设客户 Schema 每周新增几十张表，管理员希望新表自动授予 CUSTOMER_ANALYST 读取权限。Future Grants 可以降低逐表授权遗漏，但必须确认授权作用域、对象创建角色和数据库级与 Schema 级规则之间的优先关系。上线前在隔离 Schema 创建测试表，检查 SHOW GRANTS 是否符合预期，并验证不应读取的敏感表不会因宽泛的未来授权被自动开放。

## 自测

1. Future Grant 为什么不能解决历史对象权限缺失？
2. 新对象权限不符合预期时，应检查哪些授权层级？
3. 为什么对象创建角色也属于授权治理的一部分？

## 参考资料

- [Privileges for Future Objects](https://docs.snowflake.com/en/user-guide/security-access-control-configure#label-grant-privileges-future-objects)
- [Managed Access Schemas](https://docs.snowflake.com/en/user-guide/security-access-control-configure#label-managed-access-schemas)