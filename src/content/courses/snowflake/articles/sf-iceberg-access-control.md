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
## 先画清楚三条读取路径

在 Lakehouse 架构中，同一份 Iceberg 数据可能被 Snowflake、Spark 和 Trino 访问，但这三种访问不一定经过同一套授权链。

Snowflake 查询路径通常经过 Snowflake 用户、当前 Role、表对象权限、Catalog/External Volume 配置和云端存储访问身份。外部 Spark 作业则可能使用 Kubernetes Service Account 或云 IAM Role，直接访问 Catalog 和对象存储。第三种路径是用户通过共享计算平台间接提交作业，实际访问身份可能是平台服务账号，而不是提交任务的人。

因此，安全评审不能只问“Snowflake 表有没有 GRANT SELECT”。还要确认谁能读取 Catalog 元数据、谁能列出对象存储前缀、谁能读取数据文件、谁能修改 Snapshot 或执行写入，以及这些访问是否能追溯到具体人员或工作负载。

## Snowflake 的行列策略不会自动跟随数据文件

Row Access Policy 和 Masking Policy 是 Snowflake 查询路径上的治理能力。若外部引擎绕过 Snowflake，直接读取对象存储中的 Parquet 文件，就不能假设它会自动执行 Snowflake 上配置的行过滤或列遮蔽。把数据放进 Iceberg 格式并不会把 Snowflake 的 RBAC 和 Policy 一起写进每个文件。

常见做法有三种：敏感数据只允许经 Snowflake 受控访问；对外部引擎提供已经按访问域物理隔离的数据集；或者在每个查询引擎中实现并验证等价的治理策略。第三种方式容易出现策略漂移，需要有统一策略定义、版本管理和定期对账。

## 一个跨引擎访问矩阵

| 主体 | Catalog | 对象存储 | Snowflake Policy | 应验证的结果 |
| --- | --- | --- | --- | --- |
| Snowflake Analyst Role | 由 Snowflake 配置访问 | 通过 External Volume 等配置 | 按 Snowflake 查询路径执行 | 只看到授权行列 |
| Spark 批处理身份 | 外部 Catalog 凭证 | IAM 直接读取指定前缀 | 不自动继承 | 只读取作业所需数据集 |
| Trino 查询身份 | Catalog 用户/角色 | 云身份或委托凭证 | 不自动继承 | 不能读取其他租户文件 |
| 数据平台管理员 | 管理元数据和授权 | 受控运维访问 | 管理权限 | 变更有审批和审计 |

矩阵中的每个主体都要做正向和负向测试。尤其要测试“用户没有 Snowflake SELECT，但其提交的 Spark 作业身份是否仍能读取文件”。如果答案是能，就必须确认这是有意的工作负载授权，而不是无意绕过。

## 撤权和删除同样要覆盖所有引擎

用户离职或项目结束时，撤销 Snowflake Role 并不会自动撤销外部 IAM Role、Catalog 凭证或对象存储临时凭证。数据删除、法律保留和 Snapshot 清理也要考虑外部引擎缓存、导出文件和副本。多引擎环境的真正访问边界是所有可达路径的并集，而不是某一个平台的权限表。
