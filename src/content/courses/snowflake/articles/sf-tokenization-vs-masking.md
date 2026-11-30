# Tokenization、动态脱敏与匿名化的边界

## 遮罩后的客户数据，为什么仍可能被重新识别？

为什么把身份证号显示成星号，并不等于分析数据已经匿名化？

## 学习目标
区分查询时脱敏、可控替代标识和匿名化，能为客户分析选择合适方案。

## 业务场景
客户服务分析需要把交易与投诉记录关联。安全团队要求分析人员不能看到身份证号，但业务又需要识别同一客户的多条记录。显示星号、使用哈希和生成随机 Token 的安全性质不同，不能混为“隐藏字段”。

## 动态脱敏：查询时改变呈现
Snowflake Masking Policy 在查询执行时，根据 Role 或会话上下文决定返回原值还是遮罩值。底层表中的身份证号没有被改写。授权角色可以看到原值，普通分析角色看到脱敏结果。

~~~sql
CREATE OR REPLACE MASKING POLICY GOVERNANCE.MASK_ID
AS (VAL STRING) RETURNS STRING ->
  CASE
    WHEN IS_ROLE_IN_SESSION('CUSTOMER_PII_READER') THEN VAL
    ELSE 'REDACTED'
  END;
~~~

这只是机制示例。生产策略还要评估角色继承、执行上下文、策略所有权、视图和数据导出路径。查询时脱敏不会自动保护已经导出到其他系统的副本。

## Tokenization：用替代标识保持受控关联
Tokenization 使用替代值代替原始身份，例如 CUST_TKN_8F2A。若需要跨交易关联，同一客户可使用稳定 Token；若不同用途不应互相追踪，则按用途或数据域生成不同 Token。映射表应位于受限 Schema，只允许专用服务角色访问。

不要随意用确定性哈希代替 Token。身份证号等低熵值容易遭受字典枚举；跨系统复用同一哈希还会扩大关联范围。Token 服务应明确密钥管理、映射访问审计和撤销流程。

## 匿名化：考虑组合重识别风险
删除姓名和证件号后，精确交易时间、地区、商户类别和金额仍可能唯一指向某个人。匿名化要评估准标识符、稀有组合、外部数据可得性和攻击者能力。聚合、泛化、抑制和差分隐私可以降低风险，但会带来精度损失。

## 企业组合方案与验收
通常把敏感原值留在受限区，用 Masking Policy 控制查询展示；需要跨记录连接时，通过受控服务生成 Token；对外共享时，提供经过聚合和重识别风险评估的数据产品。验收普通分析角色无法读取原值和映射表，授权服务能按流程执行映射，导出数据经过风险评估。

## 自测
1. 分析师需要按客户关联交易但不能知道身份，Masking 和 Tokenization 应如何分工？
2. 为什么确定性哈希身份证号并不自动满足匿名化要求？
3. 数据集没有姓名和证件号，但含精确交易时间与地区，还需评估什么？

## 参考资料
- [Column-level Security](https://docs.snowflake.com/en/user-guide/security-column-intro)
- [Secure Data Sharing](https://docs.snowflake.com/en/user-guide/data-sharing-intro)