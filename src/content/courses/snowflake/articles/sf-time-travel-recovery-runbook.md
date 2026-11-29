# Time Travel 数据恢复 Runbook

## 错误 UPDATE 已提交，应该立即恢复整张表吗

开发人员误执行 UPDATE，影响了部分客户账户。Time Travel 可以查询过去的数据版本或创建历史克隆，但恢复范围必须与事故范围一致。直接恢复整张表可能覆盖事故发生后的合法更新。

## 先确认恢复点和影响范围

取得 Query ID、执行时间、目标表、过滤条件和受影响业务键。通过 Query History 和变更记录确定事故前最后一个正确时间点。确认表的 Time Travel 保留期和当前权限是否允许恢复。

## 选择恢复方式

可通过 AT/BEFORE 时间点查询历史数据，创建克隆进行差异分析，再选择按业务键修复或在受控窗口替换对象。对生产数据，优先在隔离 Schema 中验证恢复结果，不要直接覆盖当前表。

## 恢复后对账

比较受影响行、关键金额、业务状态和下游数据产品；确认合法更新没有丢失；记录恢复 SQL、Query ID、数据快照和复核人。若数据已传播到下游，还要确定回补范围。

## 自测

1. 为什么不能在误更新后立即把整张表回滚到事故前？
2. 历史克隆适合承担哪一步验证？
3. 恢复后应如何证明业务数据正确？

## 参考资料

- [Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel)
- [CREATE TABLE CLONE](https://docs.snowflake.com/en/sql-reference/sql/create-clone)