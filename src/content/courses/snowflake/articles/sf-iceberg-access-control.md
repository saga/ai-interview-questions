# Iceberg 表的权限与跨引擎安全边界

## Snowflake Role 有 SELECT，为什么外部引擎仍可能读取数据

Iceberg 表的数据文件位于对象存储，Catalog 和文件访问由不同组件参与。Snowflake Role 授权控制 Snowflake 内部访问，但外部 Spark 或 Trino 可能使用自己的云身份和 Catalog 权限。

## 多层权限模型

至少要区分 Snowflake 对象权限、Catalog 权限、对象存储 IAM、加密密钥权限和外部引擎身份。一个用户能通过 Snowflake 查询，不代表他能直接访问底层文件；反之，拥有 Bucket 权限的外部身份也可能绕过 Snowflake 的行列策略。

## 安全设计

对底层文件采用最小权限；限制 Catalog 写入和元数据变更；将敏感数据策略落实到各引擎的访问路径；对跨引擎读写建立身份审计。若某项 Snowflake Masking Policy 只在 Snowflake 查询路径生效，外部引擎直接读取文件时不会自动继承该策略。

## 验收

用 Snowflake Role 和外部工作负载身份分别测试允许/拒绝访问；验证策略在各引擎中是否一致；审计对象存储访问日志；确认加密密钥和数据删除流程覆盖所有访问方。

## 自测

1. 为什么 Snowflake Role 不能控制外部 Spark 直接访问对象存储？
2. Masking Policy 是否自动保护被外部引擎读取的原始文件？
3. 多引擎架构如何避免权限策略出现分叉？

## 参考资料

- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [External Volumes](https://docs.snowflake.com/en/user-guide/tables-iceberg-configure-external-volume)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)