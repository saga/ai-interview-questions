# 金融数据分类、敏感级别与控制映射

## 学习目标
能够从数据元素识别敏感性，并把分类结果映射到 Snowflake 的标签、角色和策略。

## 为什么“客户表”不是足够精确的分类
一张客户表可能同时包含姓名、公开地区、账户标识、税务编号、联系方式和风险评级。它们的敏感程度和使用目的不同。若整张表只标记为“敏感”，普通分析人员难以判断哪些字段可用；若整表按低敏处理，真正需要保护的字段又会暴露。

## 从数据元素开始分类
分类应关注数据元素及组合风险。地区单独看可能低敏，但地区、年龄、交易时间和小额账户特征组合起来，可能重新识别个人。企业可以定义 Public、Internal、Confidential 和 Restricted 等级，但具体名称和处理规则必须由数据治理、隐私和合规政策批准，不能把教学模型当成法规。

分类记录至少包含数据 Owner、业务目的、数据来源、敏感级别、允许消费者、保留期限和复核日期。数据从 Raw 复制到 Curated，不应因为换了表名就自动降级。

## Snowflake 中的 Tag 与 Policy
Tag 记录对象属性，例如 SENSITIVITY_LEVEL=RESTRICTED。Tag 本身不是加密，也不自动拒绝访问。Masking Policy 控制列值在查询时如何呈现；Row Access Policy 控制哪些行进入结果；Role 和 Grants 决定主体是否有权访问对象。

~~~sql
CREATE TAG IF NOT EXISTS GOVERNANCE.TAGS.DATA_CLASSIFICATION;
ALTER TABLE WEALTH.CUSTOMER.CUSTOMER_PROFILE
  MODIFY COLUMN TAX_ID
  SET TAG GOVERNANCE.TAGS.DATA_CLASSIFICATION = 'RESTRICTED';
~~~

这一步只是标注。后续还要把标签与策略、角色和审批流程关联，并通过策略引用信息和真实用户查询验证。只看到标签就宣布数据已受保护，是常见误判。

## 生命周期与派生数据
源数据进入平台时识别分类；转换时继承或重新评估；发布数据产品时确定消费者和目的；共享时再次确认授权与地区边界；归档和删除时执行保留规则。对客户身份信息，可以在受控区保存原值，用 Token 供普通分析数据关联，但映射表仍是敏感资产。

新列、新文件格式和 Schema Evolution 都可能引入未分类字段。应把敏感字段检测纳入摄取和发布门禁，并对例外保留审批记录。

## 验收与常见误区
建立“数据元素—分类—策略—角色—业务目的”映射。使用不同 Role 测试允许和拒绝场景；检查 Tag 与 Policy 的引用关系；抽样检查派生表、视图、卸载文件和共享对象。不要把 Tag 当访问控制，也不要认为删除姓名就实现匿名化。

## 自测
1. 设置 Restricted Tag 后，为什么仍要验证 Masking Policy 和查询结果？
2. Token 能通过映射表还原身份，为什么仍属于敏感数据？
3. 客户电话复制到分析宽表后，分类和授权应如何处理？

## 参考资料
- [Object Tagging](https://docs.snowflake.com/en/user-guide/object-tagging/introduction)
- [Column-level Security](https://docs.snowflake.com/en/user-guide/security-column-intro)