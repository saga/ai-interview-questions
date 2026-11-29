# Iceberg External Volume 与对象存储访问

## Snowflake 能查询 Iceberg 表，为什么仍需要云存储权限

Iceberg 表的数据文件通常位于对象存储。Snowflake 需要通过 External Volume 等配置访问外部存储，并遵循云端 IAM/信任配置。创建表成功并不代表所有查询和维护操作都能正常访问文件。

## External Volume 的职责

External Volume 描述 Snowflake 访问外部存储位置所需的配置和信任关系。它不是普通 Stage 的同义词，也不等于给用户开放整个 Bucket。应按最小权限授予指定路径和操作。

## 安全配置

区分 Snowflake 服务身份、云角色、存储桶策略和人类用户 Role。检查外部卷允许的路径、云端信任策略和凭证轮换。不同 Iceberg Catalog 模式的配置要求可能不同，必须按目标表类型和当前官方文档执行。

## 诊断

若表元数据可见但扫描失败，检查 External Volume 状态、云端角色信任、Bucket Policy、路径、加密密钥和网络访问。不要简单授予 Bucket 全部权限来验证。

## 自测

1. External Volume 与 Stage 有什么不同？
2. 为什么 Snowflake 用户 Role 和云端对象存储 IAM 都需要配置？
3. 表能创建但扫描失败时，应按什么顺序排查？

## 参考资料

- [External Volumes](https://docs.snowflake.com/en/user-guide/tables-iceberg-configure-external-volume)
- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)

## 最小权限的配置验证

不要直接授予整个 Bucket 的读写权限来排查问题。先确认 Snowflake 实际需要访问的前缀和操作，再配置云角色信任关系和 Bucket Policy。使用目标 External Volume 执行元数据读取、文件扫描和维护操作，分别验证权限。若只有某个操作失败，应针对缺少的权限调整，而不是扩大到所有对象路径。
