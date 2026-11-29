# 数据质量 Expectations 与持续质量监控

## 学习目标
把业务质量要求转成可执行规则，理解 Expectation、监控、隔离和修复之间的边界。

## 业务场景
每日交易文件成功加载，Task 状态也是 SUCCEEDED。财务对账却发现净额少了 2%。上游把部分退款状态从 REFUNDED 改成 RETURNED，管道没有失败，只是业务规则没有覆盖新值。数据质量不是 SQL 能否执行，而是数据是否满足业务约束。

## 质量维度与可执行规则
常见维度包括完整性、唯一性、有效性、一致性、时效性和对账性。例如交易 ID 唯一、金额非空、币种必须在参考数据范围内：

~~~sql
SELECT TRANSACTION_ID, COUNT(*)
FROM CURATED.TRANSACTIONS
GROUP BY TRANSACTION_ID
HAVING COUNT(*) > 1;

SELECT COUNT_IF(AMOUNT IS NULL OR AMOUNT < 0) AS INVALID_ROWS
FROM CURATED.TRANSACTIONS;
~~~

负金额并非在所有金融数据集里都非法；冲正、退款和借贷方向必须由业务定义明确。质量规则必须说明检查范围和例外条件。

## Expectation 不等于自动修复
Expectation 描述要满足的条件，平台可以记录度量或失败情况；但发现异常后是隔离批次、阻断发布、告警还是人工审批，仍由管道设计决定。Raw 层尽量保留原始输入和批次信息；Curated 层执行类型标准化和去重；产品层验证指标、粒度和服务承诺。

## 质量规则需要版本与责任
每条规则记录 ID、适用对象、业务解释、SQL/Expectation 定义、阈值、Owner、生效版本和豁免原因。阈值变化也应评审，不能因为近期告警太多就把完整性要求从 99.9% 降到 98%。

异常闭环包括识别批次和影响范围、区分源数据与转换问题、隔离不合格数据、修复根因、幂等重跑、与业务控制数对账并保存证据。

## 常见误区
只监控 Task 状态；把所有空值判为错误；异常后直接删除记录；没有质量 Owner；频繁调低阈值；只看总体通过率而忽略关键业务字段。

## 自测
1. Task 成功但净额少 2%，应该增加哪类检查？
2. 为什么负金额不能在所有金融数据集里一律判为非法？
3. Expectation 发现异常后，是否应该自动删除记录？还需要哪些业务决策？

## 参考资料
- [Data Quality Introduction](https://docs.snowflake.com/en/user-guide/data-quality-intro)
- [Data Quality Expectations](https://docs.snowflake.com/en/user-guide/data-quality-expectations)