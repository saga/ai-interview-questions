# Masking Policy 的设计、继承与变更

## 新增敏感列后，如何避免 Masking Policy 漏配？

新增一列敏感字段后，为什么旧列的 Masking Policy 不一定会自动保护它？

## 学习目标
掌握直接绑定和 Tag-based Masking Policy 的差异，并设计无保护空窗的策略变更流程。

## 业务场景
客户表新增 TAX_RESIDENCY_NUMBER，原有 TAX_ID 已绑定 Masking Policy。开发人员认为新列在同一张表中就应该自动受到保护。若策略直接绑定在旧列上，新列不会因为名称相似而自动继承。

## 直接绑定与 Tag-based Policy
直接绑定策略清楚、容易理解，适合少数敏感列；但对象增长后容易漏配。Tag-based Masking Policy 可把策略绑定到 Tag，再通过给列、表或 Schema 设置 Tag 统一应用，适合分类体系稳定、需要覆盖未来字段的组织。

~~~sql
CREATE TAG IF NOT EXISTS GOVERNANCE.TAGS.SENSITIVITY;
CREATE MASKING POLICY GOVERNANCE.MASK_STRING
AS (VAL STRING) RETURNS STRING ->
  CASE WHEN IS_ROLE_IN_SESSION('PII_READER') THEN VAL
       ELSE 'REDACTED' END;
ALTER TAG GOVERNANCE.TAGS.SENSITIVITY
  SET MASKING POLICY GOVERNANCE.MASK_STRING;
~~~

再为敏感列设置 Tag。示例中的角色和策略需按企业环境调整；Tag-based Policy 对类型匹配、标签继承和策略冲突有具体限制，不能假设任意标签都能附加任意策略。

## 策略上下文与默认行为
设计策略时要明确谁能看到原值、判断依据是什么、未知角色或空上下文时如何处理、数据类型是否匹配、视图和导出路径是否仍受保护，以及角色继承是否造成意外放宽。未知主体不应默认获得明文，但默认拒绝也要配套业务异常处理。

## 安全变更流程
先部署候选环境，测试普通角色、授权角色、服务账号和负向场景。检查策略引用和 Tag 关联，再验证同一列在不同角色下的查询结果。替换 Tag 上的策略时，避免先解除旧策略再慢慢绑定新策略造成保护空窗。

## 常见误区
把 Tag 当作保护本身；认为新列会自动匹配旧策略；策略切换时短暂解除保护；只测试管理员角色；忽略视图和卸载文件的边界。

## 自测
1. 新列设置同一敏感标签，与复制旧列的 Masking Policy 有何区别？
2. 为什么策略替换不应先解除旧策略再创建新策略？
3. 未知 Role 命中策略时，默认行为应如何定义并验证？

## 参考资料
- [Column-level Security](https://docs.snowflake.com/en/user-guide/security-column-intro)
- [Tag-based Masking Policies](https://docs.snowflake.com/en/user-guide/tag-based-masking-policies)