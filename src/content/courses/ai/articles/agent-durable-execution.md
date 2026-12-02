# Agent 长任务持久化与恢复

短对话可以把历史消息作为上下文。长任务却可能运行几分钟甚至几天，中间还会等待人工审批、外部系统回调或批处理完成。把所有东西都放进消息历史，无法保证进程崩溃后还能从正确位置继续。

## 把状态从对话中分离出来

任务状态应该表达业务进度，例如当前步骤、已完成操作、待处理输入、审批结果和下一步动作。消息历史只是模型理解上下文的一种材料，不是状态机。检查点要能恢复任务，并且说明哪些副作用已经发生。

例如，采购 Agent 已经创建采购申请，但还没有等待经理审批。此时服务重启，恢复逻辑应知道申请已存在，只需等待审批；不能再次创建一份申请。因而外部操作的请求 ID、返回 ID 和提交状态要与检查点一起保存。

## 检查点、幂等和恢复

检查点最好落在可恢复的业务边界，而不是机械地每生成一句话就保存一次。对工具副作用，先记录意图，再执行操作，并将外部返回结果写回状态。若在两步之间崩溃，恢复时可以查询外部系统或用幂等键安全重试。

所谓 exactly-once 通常不能仅靠本地任务队列实现。消息可能重复投递，Worker 可能在提交结果后崩溃，外部系统也可能超时但已经完成操作。工程上更现实的目标是至少一次投递加幂等执行，以及对不确定状态的人工或自动对账。

## Lease 和并发接管

多个 Worker 可能同时看到同一待处理任务。需要用 Lease 或条件更新确保只有一个 Worker 持有执行权，并定义心跳、过期和接管规则。Worker 崩溃后，任务可以被另一个 Worker 接手，但新 Worker 必须读取最新检查点并确认上一个操作的结果。

## 自测

1. 为什么消息历史不能代替业务任务状态？
2. 超时后如何判断工具操作是否已经执行？
3. Lease 机制怎样避免两个 Worker 同时推进同一任务？

## 参考资料

- [LangGraph：Persistence and checkpoints](https://docs.langchain.com/oss/python/langgraph/persistence)
- [Temporal：Durable execution](https://docs.temporal.io/)
- [AWS Builders' Library：Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
