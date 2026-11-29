# 金融数据对账与控制总额设计

## 行数一致，为什么金额仍然不一致

交易源系统向 Snowflake 发送 100 万行，目标表也有 100 万行，但财务净额差了 250 万。行数一致不能证明数据正确：可能存在金额重复、冲正方向错误、币种转换差异或时间窗口不一致。

对账（Reconciliation）需要同时比较记录数量、金额、业务键、状态分布和时间范围，并明确源端与目标端使用同一业务口径。

## 设计控制总额

每个批次记录 SOURCE_BATCH_ID、BUSINESS_DATE、SOURCE_ROW_COUNT、SOURCE_AMOUNT、TARGET_ROW_COUNT、TARGET_AMOUNT、CURRENCY_CODE、EXTRACTED_AT 和 LOADED_AT。金额控制必须按币种分组；不能把 USD 与 JPY 直接求和。

~~~sql
SELECT CURRENCY_CODE, COUNT(*) AS ROWS,
       SUM(AMOUNT) AS TOTAL_AMOUNT
FROM CURATED.TRANSACTIONS
WHERE SOURCE_BATCH_ID = 'BATCH_20261130'
GROUP BY CURRENCY_CODE;
~~~

若源系统金额以本币记录，目标系统换算为集团币种，对账应比较转换前后两套控制数，并记录汇率来源、时间点和舍入规则。

## 处理差异而不是隐藏差异

差异应分类为缺失、重复、状态映射、金额转换、时间窗口和舍入。先定位差异记录，再判断是否需要补数、冲正或修复转换逻辑。不要通过调整容差让报表“通过”，也不要用 DISTINCT 掩盖重复。

对账结果应保留批次、规则版本、源端证据、目标端 Query ID、差异明细、处理人和复核人。重大财务数据发布前，应把未解决差异与业务风险明确关联。

## 常见误区

只比行数；跨币种直接合计；把冲正当作负值错误；对账时间窗口不一致；只保存最终通过标记而不保存差异明细。

## 自测

1. 源端与目标端行数一致但金额不同，下一步应如何拆解差异？
2. 为什么金额控制总额必须按币种分组？
3. 哪些差异应阻断财务数据产品发布，哪些可以进入受控例外流程？

## 参考资料

- [Data Quality Introduction](https://docs.snowflake.com/en/user-guide/data-quality-intro)
- [Query History](https://docs.snowflake.com/en/user-guide/ui-query-history)