# Agent 终态评估与 Rainbow Deployment

多 Agent 系统执行路径具有非确定性：同一个任务可能通过不同搜索顺序、工具组合和子 Agent 交接得到相同正确结果。如果评测要求每一步工具调用都与参考轨迹一致，会把许多合法路径误判为失败。生产发布也有类似问题：长运行 Agent 会话带有状态，标准滚动更新可能中断在途任务。

## 为什么用 End-state 评估

当目标是完成一份研究报告或更新一个文件时，最重要的是最终状态是否正确、证据是否充分、是否发生未授权副作用。不同 Agent 可以走不同路径，因此应优先评估终态和关键约束，再对轨迹做抽样诊断。

轨迹仍然有价值，但应检查工具调用安全、预算和副作用，而不是要求每一步与参考序列完全相同。

## 为什么普通滚动发布会中断长会话

无状态 Web 请求通常很短，Pod 被替换后客户端可以重试。Agent 任务可能运行数分钟甚至更久，包含内存状态、工具结果和待审批操作。旧实例被强制终止，会丢失会话或留下未完成的副作用。

## Rainbow Deployment

Rainbow Deployment 让新旧版本并行运行：新会话逐渐进入新版本，已有会话继续由旧版本处理，直到自然结束或超过排空期限，再下线旧版本。路由要知道会话所属版本，并能处理版本不可用、超时和迁移失败。

这不同于只给 Pod 加 Session Affinity。亲和性只能保证新请求路由到同一实例附近，不能阻止平台终止仍持有活跃会话的旧实例。

## 自测

1. 为什么非确定性 Agent 应优先评估终态而不是固定工具轨迹？
2. 普通无状态滚动更新为什么可能破坏长运行 Agent 会话？
3. Rainbow Deployment 如何同时处理新会话与在途旧会话？

## 参考资料

- [AWS Step Functions: Gradual Deployment of State Machine Versions](https://docs.aws.amazon.com/step-functions/latest/dg/version-rolling-deployment.html)
- [Kubernetes: Deployment Strategies](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- [LangGraph: Persistence](https://docs.langchain.com/oss/javascript/langgraph/persistence)

## 版本升级期间的长会话例子

某 Agent 正在执行 15 分钟的故障调查，已经打开多个日志流并保存待处理证据。此时 Kubernetes 发布新版本，旧 Pod 若像普通无状态服务一样立即终止，会丢失执行上下文；若直接把请求路由到新版本，新旧工具 Schema 可能不兼容。

Rainbow Deployment 可以让旧版本继续承接已有会话，新版本接收新会话。路由层要记录会话绑定版本，并在旧会话完成或超过排空期限后再下线旧实例。跨版本恢复时，需要明确是否能迁移状态，不能假设内存上下文天然兼容。

发布门禁应同时检查新版本的任务成功率和在途会话排空情况。只看新 Pod 的健康检查不足以证明长任务不会被中断。
