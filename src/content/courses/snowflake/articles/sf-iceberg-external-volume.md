# Iceberg External Volume 与对象存储访问

Snowflake 能查询 Iceberg 表，背后仍然需要访问对象存储中的数据文件和相关元数据。External Volume 用于配置 Snowflake 与外部云存储之间的信任和访问关系。它不是普通 Stage 的同义词，也不意味着给 Snowflake 用户开放整个 Bucket。

## 先分清三个身份层次

- **Snowflake 用户 Role**：决定用户能否使用数据库、Schema、表和 External Volume 等 Snowflake 对象；
- **Snowflake 服务访问身份**：代表 Snowflake 服务访问云存储时使用的受信任身份；
- **云端 IAM 与存储策略**：决定该身份能访问哪些 Bucket、Prefix、对象和密钥。

用户有表的 SELECT 权限，不代表他可以直接访问底层 Bucket。反过来，云 IAM 允许某个工作负载读取对象，也不意味着它自动拥有 Snowflake 的对象权限或受到 Snowflake Row Access Policy 保护。

## External Volume 的配置边界

External Volume 描述 Snowflake 访问外部存储所需的配置和信任关系。实际配置涉及云角色或信任机制、允许的存储位置、Bucket Policy 和加密密钥权限。不同云平台、Iceberg 表管理模式和 Catalog 模式可能有不同要求，必须按目标架构和当前官方文档核对。

设计时至少确认：

- 存储账户、Region、Bucket 和允许的路径；
- Snowflake 服务身份如何被云端信任；
- 需要读取、写入还是维护哪些对象；
- 是否使用客户管理密钥，以及密钥策略是否允许所需操作；
- External Volume 对象由哪个 Role 管理和使用；
- 访问日志和凭证轮换由谁负责。

## 最小权限验证

不要直接授予整个 Bucket 的读写权限来排查问题。先确认 Snowflake 实际需要访问的前缀和操作，再配置云角色信任关系和 Bucket Policy。使用目标 External Volume 分别执行元数据读取、文件扫描和维护操作，确认各项权限。若只有某个操作失败，应针对缺少的权限调整，而不是扩大到所有对象路径。

## 案例：表元数据可见，但查询扫描失败

用户可以看到 Iceberg 表定义，却在查询时收到存储访问错误。调查时分层检查：Snowflake Role 是否拥有表和 External Volume 的必要权限；External Volume 是否可用；云端信任策略是否允许 Snowflake 使用对应角色；Bucket Policy 是否覆盖正确路径；KMS Key 是否允许解密；文件是否仍存在且 Catalog 元数据指向正确位置。

不能因为表能创建就认为存储链路已经验收。元数据可见和数据文件可读是两件事。

## 运维与变更

Bucket 路径迁移、云角色调整、密钥轮换和跨区域复制都可能影响 Iceberg 表。变更前列出受影响表和消费者，安排测试窗口，并保留旧配置的回退条件。变更后验证新旧 Snapshot 读取、文件扫描和维护操作。

## 自测

1. 是否区分 Snowflake Role 与云端 IAM？
2. External Volume 是否只覆盖业务需要的路径？
3. 元数据读取、文件扫描和密钥解密是否分别验证？
4. 云角色和密钥是否有 Owner、轮换和审计？

## 参考资料

- [External Volumes](https://docs.snowflake.com/en/user-guide/tables-iceberg-configure-external-volume)
- [Iceberg Tables](https://docs.snowflake.com/en/user-guide/tables-iceberg)
