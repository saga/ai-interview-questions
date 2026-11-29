# Snowpipe Streaming：实时写入、通道与故障恢复

## 什么时候应该直接写入行，而不是先生成文件？

订单服务每秒产生几千条状态变化。运营看板希望几秒内看到新订单，风控系统也要尽快发现异常。传统文件加载通常要先整理文件、上传到 Stage，再由 COPY 或 Snowpipe 加载；如果事件量持续不断，这种文件流程可能带来不必要的等待。

Snowpipe Streaming 允许应用把一批批行数据直接写入 Snowflake 表，不必先生成并上传文件。它适合持续产生的事件、传感器记录和变更数据。若源系统本来就按小时或每天交付文件，COPY 或 Snowpipe 通常更简单，不必为了“实时”增加一套持续运行的客户端。

选择 Snowpipe Streaming 时，第一件事不是调吞吐量，而是明确两个业务要求：**事件是否必须按顺序写入？客户端重启后能否从上次确认的位置继续，且不重复写入？** 这决定了应该使用哪种 Channel。

## Channel 是一条写入通道，Named 和 Elastic 的保证不同

Channel 可以理解为客户端向 Snowflake 写入数据的一条逻辑通道。一个客户端可以按源系统的分区建立多条通道，例如 Kafka 的每个 partition 对应一条 Named Channel。通道负责承接行数据，也用于记录写入进度和监控状态。

Snowpipe Streaming 的高性能架构提供两类通道：

| 通道类型 | 适合的场景 | 顺序保证 | 重试时的交付语义 |
| --- | --- | --- | --- |
| Elastic Channel | 多个生产者并发写入，允许下游处理重复或无序数据，例如部分日志和遥测 | 不保证顺序 | 至少一次；结果不确定时重试，可能重复写入 |
| Named Channel | 需要按源分区保持顺序，且需要基于源端位置恢复的场景，例如 Kafka CDC、计费和库存变化 | 同一条通道内保持写入顺序，不同通道之间没有全局顺序 | 可使用 offset token 实现按通道恢复和 exactly-once 摄取 |

“Exactly-once”在这里有明确边界：Named Channel 可以按提交进度恢复写入，避免同一源记录被重复摄取；这不代表 Snowflake 之外的下游流程也自动 exactly-once。订单通知、邮件、外部数据库更新等副作用，仍需要各自的业务幂等设计。

## Named Channel 如何记住上次写到哪里？

假设 Kafka 的一个 partition 已经读到 offset 20。客户端把该批记录写入 Snowflake 时，可以同时附上一个 offset token，例如字符串 `20`。Snowflake 在对应数据批次的 checkpoint（提交检查点）成功后，保存这个 token。

客户端重启并重新打开同一条 Named Channel 时，可以读取最后一次已提交的 token。如果返回的是 `20`，Kafka 消费者就从下一条记录 21 开始读取，而不是再读 20。这样可以避免重复处理已经提交的记录。

这里有三个不同的动作，不要混为一谈：

1. **发送数据**：客户端把行和 offset token 交给 Snowflake。此时不能仅凭“请求已发出”就认定数据已经提交。
2. **保存检查点**：对应的行批次提交后，Snowflake 才保存这批数据关联的 offset token。客户端应读取最后已提交的 token，再决定源端进度是否可以向前移动。
3. **查询表数据**：表中数据何时对查询可见，是另一个观察点。不能把收到客户端响应、checkpoint 已提交和下游查询完成当成同一个状态。

Snowflake 保存了 token，但不会替你的 Kafka 消费者移动读取位置，也不会替你永久保存尚未提交的源记录。客户端必须保留仍可能需要重放的数据，重启后依据最后提交的 token 恢复。Named Channel 还必须保持稳定的通道身份；如果长时间不使用，通道及其 token 可能被自动清理，不能把它当成永久检查点存储。

## 网络超时后，为什么不能简单地从当前 offset 继续？

客户端提交一批记录后，可能遇到网络断开：请求已经到达 Snowflake，但响应没有返回。应用此时无法仅凭超时判断写入有没有成功。

若直接从本地保存的下一个 offset 继续，可能跳过实际没有提交的记录；若把整批数据无条件重发，又可能重复写入。Named Channel 的恢复流程是重新打开通道，读取 Snowflake 返回的最后已提交 offset token，再从该位置之后重放源记录。

例如，重开通道后得到 token `20`，客户端应从 21 开始；不能再把 20 重发一次。重放的数据要保留原来的 token 和顺序。不要把 token 当作业务事件 ID：它表示源端处理进度，业务事件仍应有独立的 `event_id` 或业务主键，供下游去重和对账。

Elastic Channel 没有 Named Channel 的源 offset 恢复机制。对于结果不确定的请求，重试可能产生重复记录；如果业务不能接受重复，应选择 Named Channel，或在下游设计明确的去重策略。

## 已提交的 checkpoint 不代表每一行都成功进入目标表

Snowpipe Streaming 高性能架构的行级错误处理采用 `ON_ERROR=CONTINUE`。一批数据中有些行可能成功写入，另一些行因类型不匹配、必填字段缺失等原因被拒绝；即使有行被拒绝，该批次的 checkpoint 仍可能提交并向前移动。

因此，“最后已提交 offset 已经到 20”只能说明通道已经处理到这个进度，不能证明 20 之前的每一行都进入了目标表。生产客户端还需要：

- 开启适用的错误日志，将被拒绝的行保存到错误表；
- 监控 Channel Status 中的行错误数和错误率；
- 将错误记录保留到可以修正和重新处理；
- 将来源事件数、成功写入数、拒绝数和下游汇总结果做对账。

如果某批数据达到业务规定的错误阈值，客户端可以停止继续提交并触发告警。高性能架构的 `ON_ERROR=CONTINUE` 不会自动把整批数据回滚，也不能把停止后续提交误认为撤销已经完成的写入。

## 按源系统分区设计通道和恢复流程

以 Kafka 订单事件为例，可以让每个 Kafka partition 对应一条 Named Channel。这样同一 partition 的事件按顺序写入，不同 partition 则并行处理。若订单更新分布在不同 partition，不能假设它们之间有全局先后顺序；下游仍要根据订单 ID、业务版本或事件时间处理并发和乱序。

工程上至少要做好以下事情：

1. 为每个源分区建立稳定、可预测的 Channel 名称；活动期间保持通道长期复用，不要每批数据都重新创建。
2. 为每条来源记录保留原始 partition 和 offset，并将 offset token 原样传给对应 Named Channel。
3. 只有读取到 Snowflake 已提交的 offset token 后，才允许源端消费者提交或清理相应进度之前的数据。
4. 重启或遇到通道失效时，重新打开通道，先读取最后已提交 token，再从下一条记录恢复。
5. 监控 checkpoint 进度和行错误，两者分别代表“处理到了哪里”和“多少记录被拒绝”，不能用其中一个替代另一个。
6. 定期确认通道仍然有效。Named Channel 长时间没有写入时，Snowflake 会清理通道及其 token；恢复方案需要有独立的源端位点或持久化记录。
7. 用重复批次、ACK 丢失、客户端崩溃、行级错误和多分区并发演练恢复过程。

## 自测

1. 多个生产者需要同时写入，业务允许重复和无序，应该评估 Elastic Channel 还是 Named Channel？为什么？
2. Kafka partition 的最后已提交 offset token 是 20，客户端重启后应该从哪条记录继续？为什么不能再次发送 20？
3. Named Channel 保证通道内顺序，是否意味着同一张表的多个 Channel 之间也有全局顺序？
4. Channel 的 checkpoint 已经前移，但一批记录中有几行被拒绝。为什么不能据此认定所有记录都已进入目标表？
5. 客户端提交后遇到网络超时，怎样判断是否需要重放？还需要保留哪些源记录？

## 参考资料

- [Snowpipe Streaming overview](https://docs.snowflake.com/en/user-guide/snowpipe-streaming/data-load-snowpipe-streaming-overview)
- [Named Channels and exactly-once delivery](https://docs.snowflake.com/en/user-guide/snowpipe-streaming/snowpipe-streaming-channels)
- [Choosing a channel type](https://docs.snowflake.com/en/user-guide/snowpipe-streaming/snowpipe-streaming-choosing-channel-type)
- [Named Channel operations](https://docs.snowflake.com/en/user-guide/snowpipe-streaming/snowpipe-streaming-operations)
- [Error handling in the high-performance architecture](https://docs.snowflake.com/en/user-guide/snowpipe-streaming/snowpipe-streaming-high-performance-error-handling)
