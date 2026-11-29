# 事件时间、水位线与迟到数据处理

## 实时看板为什么会不断改写昨天的数字

交易事件按网络到达顺序写入 Snowflake，但事件发生时间可能更早。若报表只统计当前已到达数据，历史日期的总额会随着迟到事件持续变化。团队需要定义何时认为某个时间窗口“基本完整”，以及迟到事件如何修正结果。

事件时间是业务事件发生时刻；处理时间是平台处理时刻。水位线（Watermark）通常是流处理系统对“某个事件时间之前的数据大概率已到达”的进度估计。它不是 Snowflake Stream 的同义词，也不是平台自动保证不会再有更早事件。

## 在 Snowflake 中实现窗口闭合

Snowflake 管道可以通过源端事件时间、最大已处理时间、允许迟到窗口和调度逻辑构建类似水位线的业务机制。比如业务日结束后仍等待 90 分钟，再将该窗口标记为 provisional 或 closed。若后续有迟到事件，则触发回补并发布修订版本。

不要把 TARGET_LAG 当作事件时间水位线。Dynamic Tables 的目标延迟描述结果新鲜度目标，不等于源事件完整性保证。

## 结果状态需要对消费者可见

数据产品应区分 provisional、final 和 corrected。消费者需要知道当前结果是否仍可能变化、最后处理到哪个事件时间、迟到数据如何重算。若报表只提供一个数字，业务方可能把暂定结果当成已结算数据。

## 验收

模拟事件乱序、超过允许窗口的迟到、源系统时钟偏差和重复事件。检查历史窗口是否正确回补，指标版本是否可追溯，消费者是否能识别修订。

## 自测

1. Watermark 表示什么估计？为什么不是绝对的完整性承诺？
2. Dynamic Tables 的 TARGET_LAG 与事件时间水位线有何区别？
3. 业务日已标记 final 后又收到迟到交易，如何处理并通知消费者？

## 参考资料

- [Dynamic Tables Overview](https://docs.snowflake.com/en/user-guide/dynamic-tables/overview)
- [Streams Introduction](https://docs.snowflake.com/en/user-guide/streams-intro)