# Join 基数膨胀与重复累计诊断

## 一次 Join 为什么让财务金额翻倍

订单事实表每笔订单一行，客户地址表却为同一客户保存多段历史记录。直接按 CUSTOMER_ID Join 后，订单会匹配多条地址，SUM(ORDER_AMOUNT) 被重复累计。SQL 语法正确，结果却违反业务粒度。

## 先检查两侧键的唯一性

对维度表检查目标键是否唯一；对历史维度检查业务时间窗口内是否只有一个有效版本。Join 前后比较行数和金额，并抽样检查被放大的业务键。不要用 DISTINCT 或最终 SUM(DISTINCT amount) 修补，因为不同订单可能金额相同，真正的重复仍然存在。

## 正确的历史 Join

若订单需要使用交易发生时有效的客户地址，应按 CUSTOMER_ID 和有效时间区间匹配。若业务只关心当前地址，则应先明确选取当前记录，而不是让 SQL 偶然匹配多行。

## Query Profile 的作用

Query Profile 可以显示 Join 输入输出行数和算子成本，帮助发现数据放大，但它无法判断业务上哪个地址才正确。业务规则仍需由数据 Owner 定义。

## 自测

1. 一笔订单匹配两个地址版本，为什么金额会翻倍？
2. 为什么 SUM(DISTINCT amount) 不是可靠修复？
3. Query Profile 能证明 Join 结果在业务语义上正确吗？

## 参考资料

- [Query Profile](https://docs.snowflake.com/en/user-guide/ui-query-profile)
- [Object Dependencies](https://docs.snowflake.com/en/user-guide/object-dependencies)

## 排错步骤：从结果差异定位关系问题

建议先在不 Join 的情况下分别统计事实表和维度表的业务键唯一性，再对少量已知样本执行 Join，观察一条事实匹配了几条维度记录。接着比较 Join 前后的记录数、金额总额和关键业务键；如果行数增加但事实金额也按相同比例增加，通常说明关联基数被放大。对于历史维度，还要验证每个事实时间点只命中一个有效版本。修复后应把唯一性、有效时间不重叠和金额对账写成自动化测试，防止下次数据回填再次引入重复。
