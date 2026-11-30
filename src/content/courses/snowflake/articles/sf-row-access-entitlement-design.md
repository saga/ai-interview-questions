# Row Access Policy 与金融数据授权模型


![Row Access Policy 查询授权路径](/diagrams/snowflake-row-access-policy.svg)


## 表级 SELECT 授权后，如何限制用户可见的客户记录？

为什么给分析师表级 SELECT 权限后，还需要限制他能看到哪些客户行？

## 学习目标
理解对象授权与行级授权的区别，并将业务 Entitlement 转换为可验证策略。

## 业务场景
跨区域金融机构把客户账户放入统一数据集。东京团队只能查看日本客户，纽约团队只能查看美国客户；财富管理业务还要求客户经理只能查看自己负责的账户。为每个地区或客户经理复制一张表会迅速增加维护和对账成本。

## Row Access Policy 的作用
Row Access Policy 在查询时按策略过滤行。它补充对象级授权，不取代 Role 对数据库、Schema、表和视图的基本权限。Role 决定是否能访问数据产品，行策略决定能看到哪些记录，Masking Policy 决定列值如何呈现。

## 把业务 Entitlement 映射为行级规则
授权关系表可以记录用户与地区：

~~~sql
CREATE TABLE GOVERNANCE.USER_REGION_ACCESS (
  LOGIN_NAME STRING,
  REGION_CODE STRING
);
CREATE OR REPLACE ROW ACCESS POLICY GOVERNANCE.REGION_POLICY
AS (ROW_REGION STRING) RETURNS BOOLEAN ->
  EXISTS (
    SELECT 1 FROM GOVERNANCE.USER_REGION_ACCESS A
    WHERE UPPER(A.LOGIN_NAME) = UPPER(CURRENT_USER())
      AND A.REGION_CODE = ROW_REGION
  );
~~~

策略还需附加到目标表。生产实现还要保护授权表自身，处理服务账号、过期授权、空值和角色上下文。授权表不能被普通用户直接读取，否则用户可能看到所有人的权限映射。

## 有效期与角色上下文
客户经理调岗或账户转移时，授权应按业务生效时间变化，而不是靠修改 SQL 中的角色名称。对临时授权还要定义自动到期和撤销机制。复杂策略可能增加查询成本，应结合 Query Profile 观察。

## 验证没有越权
使用 POLICY_CONTEXT 可模拟策略上下文，但仍应在真实角色和会话中做集成测试。测试允许地区、禁止地区、无授权、过期授权、空地区、服务账号和角色继承。把返回行与独立授权清单对账；零行可能表示策略正确，也可能是授权映射缺失。

## 自测
1. Role 的对象权限与 Row Access Policy 分别解决什么问题？
2. 客户经理转岗后，如何让账户授权按业务生效时间变化？
3. 为什么查询返回 0 行不能单独证明策略正确？

## 参考资料
- [Understanding Row Access Policies](https://docs.snowflake.com/en/user-guide/security-row-intro)
- [Policy Context Function](https://docs.snowflake.com/en/sql-reference/functions/policy_context)