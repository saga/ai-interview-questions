# 跨区域数据治理与数据驻留

## 数据复制到另一个 Region，是否自动满足数据驻留要求

金融机构希望在不同区域提供分析服务。技术团队可以复制数据库，但监管和合同要求可能限制个人数据、支付数据或特定业务记录跨境。复制能力不等于法律许可。

## 数据驻留是业务与合规决策

需要识别数据主体所在地、数据类别、处理目的、接收方、访问主体和适用法规/合同。不同数据集可能有不同允许区域。应由法务、隐私和合规团队确定适用规则，架构团队把规则落实到账户、Region、共享和访问路径。

## Snowflake 架构控制

可以按 Region 规划账户和数据产品，使用受控 Secure Sharing 或复制机制，并通过 Role、Masking Policy、Row Access Policy 限制访问。跨区域复制前要明确哪些对象允许复制、哪些必须留在本地、目标端谁能访问，以及如何审计。

## 验收

为每个数据集记录允许区域和复制依据；检查复制清单；验证目标账户授权；确认查询、卸载和应用访问不会绕过区域限制；保留审批和复制事件证据。

## 自测

1. Snowflake 支持跨区域复制，为什么不能据此认定数据可以跨境？
2. 哪些数据元素需要单独评估驻留要求？
3. 如何验证目标 Region 的访问控制没有放宽？

## 参考资料

- [Replication Across Regions and Cloud Platforms](https://docs.snowflake.com/en/user-guide/database-replication-intro)
- [Secure Data Sharing Across Regions](https://docs.snowflake.com/en/user-guide/secure-data-sharing-across-regions-platforms)

## 数据驻留决策记录

对每个数据产品记录数据主体范围、敏感级别、允许区域、复制目的、消费者账户、保留要求和审批依据。不要只在账户层记录“允许复制”，因为同一账户可能包含不同法律依据和数据类型。数据产品新增字段或消费者变更时，重新评估是否引入新的个人信息或受限数据，并保留复核时间和责任人。
