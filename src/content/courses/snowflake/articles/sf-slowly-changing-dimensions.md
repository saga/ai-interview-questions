# 缓慢变化维度与历史客户属性

## 报表中的历史客户地区为什么会跟着搬家变化

客户在 2025 年住在加州，2026 年迁往纽约。财务团队重新计算 2025 年收入时，报表却把历史交易也归到纽约。原因通常是维度表只保留当前客户属性，历史事实 Join 到最新记录，丢失了交易发生时的业务状态。

缓慢变化维度（SCD）用于管理属性变化。Type 1 覆盖旧值，适合不需要保留历史的修正；Type 2 新增版本行，保存有效时间区间；Type 3 只保留有限的前值字段，适用于少量明确的比较需求。

## Type 2 的基本结构

客户维度可以包含 CUSTOMER_KEY、CUSTOMER_ID、REGION、VALID_FROM、VALID_TO 和 IS_CURRENT。每次业务属性变化，关闭旧版本并插入新版本。交易事实按交易发生时间关联：

~~~sql
SELECT F.TRANSACTION_ID, D.REGION
FROM CURATED.TRANSACTIONS F
JOIN DIM.CUSTOMER_HISTORY D
  ON F.CUSTOMER_ID = D.CUSTOMER_ID
 AND F.BUSINESS_TIME >= D.VALID_FROM
 AND F.BUSINESS_TIME <  D.VALID_TO;
~~~

采用左闭右开区间可避免边界时间同时命中两个版本。开放结束时间可用明确的远期值或 NULL，但 Join 条件要与约定一致。

## 变更与迟到数据

如果源系统迟到地修正了客户地址，团队必须决定是重写历史区间，还是保留“当时系统所知”的版本。业务有效时间（Valid Time）与系统记录时间（System Time）可能不同，审计型场景需要同时保存两种时间。

加载 Type 2 时应保证幂等：同一变更重复到达不能生成多个相同版本；相邻区间不能重叠；当前记录只能有一个。用窗口函数检查区间重叠，并对每日版本数量做质量监控。

## 常见错误

只保留当前值会破坏历史报表；把入库时间当作业务生效时间会造成历史错位；用 BETWEEN 两端都包含会让边界时刻匹配两条记录。

## 自测

1. 客户搬家后，历史交易应该归到哪个地区？
2. 为什么有效时间 Join 推荐使用左闭右开区间？
3. 源系统在三个月后修正了历史地址，应如何决定是否回溯历史维度？

## 参考资料

- [Snowflake SQL Reference](https://docs.snowflake.com/en/sql-reference)
- [Streams and Tasks](https://docs.snowflake.com/en/user-guide/streams-intro)