# Stream Staleness、Offset 与恢复

## CDC 停了几天，Stream 为什么突然不能继续使用

Snowflake Stream 记录相对于某个源对象版本的变更位置。若消费者长时间不推进 offset，底层表的变更跟踪保留窗口可能被超过，Stream 就可能进入 STALE 状态。此时不能把它当作仍完整记录所有未消费变化的队列。

## 读取不等于消费

SELECT Stream 可以查看当前待处理变更，但不会单独推进 offset。通常需要成功提交读取该 Stream 的 DML 事务，才会推进消费位置。把 Stream 查询结果写入目标表并成功提交，与单纯查看结果是不同操作。

## 监控消费滞后

监控 Stream 的 STALE_AFTER、当前时间、最近成功消费时间和 Task 运行状态。若消费链停滞，先检查 Task 是否暂停、权限是否变化、Warehouse 或 Serverless 执行是否失败，再评估剩余保留窗口。

## 失效后的恢复

若 Stream 已经 Stale，不应假装缺失期间的变化仍完整可读。通常需要从源端重新建立快照或基线，再从新的时间点恢复增量消费。恢复方案必须对账快照时点与 CDC 起点，避免缺口或重复。

## 常见误区

把 Stream 当作无限期消息队列；认为 SELECT 就会消费；只监控 Task 成功率而不监控 Stream 状态；Stale 后直接重建 Stream 却没有快照对账。

## 自测

1. SELECT Stream 后为什么 offset 不一定推进？
2. Stream 变为 Stale 后，为什么不能只重新创建一个 Stream 就宣称恢复完整？
3. 如何设计快照与新 CDC 起点之间的对账？

## 参考资料

- [Streams Introduction](https://docs.snowflake.com/en/user-guide/streams-intro)
- [Manage Streams](https://docs.snowflake.com/en/user-guide/streams-manage)