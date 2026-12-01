# Iceberg 表的权限与跨引擎安全边界

Iceberg 表允许多个计算引擎围绕开放表格式访问同一份数据，但“数据共享”也意味着权限边界更复杂。Snowflake Role 上有 SELECT，并不自动决定 Spark 或 Trino 能否读取底层 Parquet 文件；反过来，某个云服务身份拥有对象存储权限，也不代表它受到 Snowflake 的行级或列级策略保护。

## 至少存在五层访问控制

1. Snowflake 对象权限：数据库、Schema、表和相关对象的 USAGE、SELECT 等权限；
2. Catalog 权限：谁可以读取或修改 Iceberg 元数据、注册表和表定义；
3. 对象存储 IAM：谁能读取、写入或删除底层数据文件；
4. 加密密钥权限：谁可以使用用于加密数据的 KMS Key；
5. 外部引擎身份：Spark、Trino、Flink 等工作负载以哪个云身份访问 Catalog 和文件。

这几层必须按实际表类型、Catalog 选择和访问路径确认。Snowflake 管理的 Iceberg 表、外部管理的 Iceberg 表以及不同 Catalog 集成模式，控制面和责任分工可能不同。

## 为什么 Snowflake Policy 不会自动保护所有引擎

假设 Snowflake 中某张表应用了 Row Access Policy，只允许业务部门看到自己的客户数据。用户通过 Snowflake 查询时，策略可按其设计执行。但如果外部 Spark 使用具有 Bucket 读取权限的 IAM Role 直接访问底层文件，它并不会自动执行 Snowflake 的 Row Access Policy 或 Masking Policy。

因此，不能把 Snowflake 查询层策略当成底层文件的通用数据保护。若外部引擎需要访问同一份数据，必须在其访问路径上建立等效控制，或者通过受控的数据产品/视图暴露经过授权的数据。

## 设计建议

为每个外部引擎创建独立工作负载身份，不使用共享管理员凭证；按 Bucket、Prefix 或数据产品划分对象存储权限，避免广泛读写；将 Catalog 写权限与数据文件读取权限分开；对敏感数据使用经过验证的发布层或脱敏数据集；审查 KMS 权限、跨账户访问和密钥轮换；为每个访问路径记录身份、数据对象、操作和时间。

若外部引擎具有直接文件访问能力，应把它视为独立的数据访问路径，而不是 Snowflake 查询的另一个客户端。

## 案例：Spark 作业绕过行级策略

风险团队发现，Snowflake 用户只能查看本部门客户记录，但某 Spark 作业导出的结果包含多个部门的数据。排查后发现 Spark 使用独立 IAM Role 直接读取 Iceberg 文件，没有执行 Snowflake Row Access Policy。

修复不能只调整 Snowflake Role。需要先确认 Spark 作业是否真的需要全量数据，再收紧 IAM 范围、调整数据发布方式，并在外部引擎中实施授权过滤或改为访问受控结果集。最后分别测试 Snowflake 和 Spark 的允许/拒绝场景，并检查对象存储访问日志。

## 验收矩阵

| 访问主体 | 访问路径 | 必须验证 |
| --- | --- | --- |
| Snowflake 分析 Role | Snowflake SQL | 对象权限、Row Access、Masking |
| Spark 工作负载 | Catalog + Object Storage | IAM、Catalog 权限、数据过滤 |
| Trino 工作负载 | Catalog + Object Storage | 身份隔离、表权限和策略一致性 |
| 运维身份 | 元数据与存储管理 | 管理权限、密钥和审计 |

## 自测

1. 是否列出了每个引擎的实际访问路径？
2. Snowflake 策略是否被误认为会保护直接文件访问？
3. Catalog、对象存储和 KMS 权限是否分离？
4. 是否用外部身份做了负向访问测试？

## 参考资料

- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
- [External Volumes](https://docs.snowflake.com/en/user-guide/tables-iceberg-configure-external-volume)
- [Access Control Overview](https://docs.snowflake.com/en/user-guide/security-access-control-overview)
