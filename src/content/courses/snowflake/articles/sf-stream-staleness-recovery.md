# Stream Staleness、Offset 与恢复

Snowflake Stream 记录相对于源对象版本的变更位置。若消费者长时间不推进 Offset，底层表的变更跟踪保留窗口可能被超过，Stream 就可能进入 STALE 状态。此时不能把它当作仍完整记录所有未消费变化的消息队列。

## 读取不等于消费

SELECT Stream 可以查看当前待处理变更，但不会单独推进 Offset。通常需要成功提交读取该 Stream 的 DML 事务，才会推进消费位置。把 Stream 查询结果写入目标表并成功提交，与单纯查看结果是不同操作。

因此，监控不能只看 SELECT 是否成功，还要确认消费事务是否提交，以及目标表是否完成预期更新。

## 监控消费滞后

监控 Stream 的 STALE_AFTER、当前时间、最近成功消费时间和 Task 运行状态。若消费链停滞，先检查 Task 是否暂停、权限是否变化、Warehouse 或 Serverless 执行是否失败，再评估剩余保留窗口。

对关键 CDC 管道，应将源表变更速率、消费者频率和最大允许停滞时间纳入 SLO。告警应在 Stream 进入 Stale 前触发，而不是等到数据已经不可恢复时才通知。

## Stream Stale 后如何恢复

若 Stream 已经 Stale，不应假装缺失期间的变化仍完整可读。通常需要从源端建立新的快照或基线，再从新的时间点恢复增量消费。恢复方案必须对账快照时点与 CDC 起点，避免缺口或重复。

例如先在一致时间点提取源表快照，再建立新的 Stream，并确保后续变更从正确的边界开始捕获。具体流程应考虑源表持续写入和快照一致性，不能在无协调的情况下先做全量快照、再随意创建 Stream。

## 案例：消费者停滞三天

源表持续更新，Stream 因变更跟踪窗口被超过而 Stale。恢复时先检查 STALE_AFTER、源表保留配置和最近消费时间，再判断能否从现有 Stream 继续，还是必须从可靠水位重建增量。重建后将源表区间计数、目标表主键和金额汇总对账，并记录缺口窗口。

## 场景分析

某 Task 因权限变更连续失败三天，Stream 已接近 STALE_AFTER。团队不能只恢复 Task 后就继续处理，因为变更跟踪窗口可能已经失效。先确认最后成功消费时间、源表保留配置和目标表水位；若 Stream 已 Stale，则在一致时间点重建快照和新 CDC 起点，再对账缺失与重复事件。不能把过期 Stream 当作完整消息队列继续消费。

## 自测

1. 是否区分读取 Stream 和推进 Offset？
2. 是否监控 STALE_AFTER 和消费滞后？
3. Stale 后是否通过快照与新 CDC 起点建立连续性？
4. 是否完成缺口和重复数据对账？

## 参考资料

- [Streams Introduction](https://docs.snowflake.com/en/user-guide/streams-intro)
- [Manage Streams](https://docs.snowflake.com/en/user-guide/streams-manage)
