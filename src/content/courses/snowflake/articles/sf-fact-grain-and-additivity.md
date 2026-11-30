# 事实表粒度、可加性与指标正确性

## 为什么同一张报表会把金额算大

财务团队把交易明细与客户地址历史表 Join，再按地区汇总净销售额。Join 前金额为 100 万，Join 后变成 130 万。SQL 没有报错，数据类型也正确，问题来自事实表粒度与维度关系：一笔交易匹配了两个有效地址记录。

粒度（Grain）描述事实表一行代表什么。它必须在建表前明确，例如“一笔已入账交易的一条分录”，而不是模糊地写“交易数据”。

## 先定义一行，再选择主键

如果一笔交易可能拆成多条分录，TRANSACTION_ID 就不是唯一键；可能需要 TRANSACTION_ID + LINE_NUMBER。若同一证券在一个账户一天内有多次成交，账户+证券+日期也未必唯一。主键必须来自业务事件语义，不能为了通过测试随意拼列。

在 Snowflake 标准表中，PRIMARY KEY/UNIQUE 约束通常不强制执行，因此应显式检查：

~~~sql
SELECT TRANSACTION_ID, LINE_NUMBER, COUNT(*)
FROM CURATED.TRADE_LEDGER
GROUP BY 1, 2
HAVING COUNT(*) > 1;
~~~

## 可加、半可加和不可加指标

交易金额通常可按时间、客户和地区求和；账户余额可以跨账户求和，却不能把每日余额跨日期直接相加；百分比、收益率和平均价格通常不能简单求和。指标是否可加取决于业务含义和聚合维度。

例如日终资产余额应按日期选取每个账户的最新值，再汇总，而不是把一个月每天的余额累加。将指标定义放在 Semantic View 或数据产品契约中时，必须写清楚粒度和聚合规则。

## Join 前后都要检查基数

对事实表和维度表 Join，先验证维度键在目标有效时间内唯一，再比较 Join 前后的记录数和金额。若结果扩大，不能直接用 DISTINCT；那可能掩盖真实的一对多关系或历史维度错误。

## 自测

1. 日终余额为什么不能像交易金额一样按日期求和？
2. Join 后总金额增加 30%，最先应检查哪项关系？
3. 交易 ID 在一笔交易拆成多条分录时还能作为唯一键吗？

## 参考资料

- [Snowflake Constraints](https://docs.snowflake.com/en/sql-reference/constraints)
- [Semantic Views Overview](https://docs.snowflake.com/en/user-guide/views-semantic/overview)