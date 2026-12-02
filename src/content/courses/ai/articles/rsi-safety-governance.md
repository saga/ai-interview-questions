# RSI 安全、目标保持与治理

自演化系统的风险不只来自一次错误回答，还可能通过记忆、工具、技能和后续训练跨轮次累积。系统每次更新都可能改变自身行为边界，因此安全属性必须在每次状态转移后重新验证。

## 目标漂移和评估器漂移

目标漂移可能来自奖励投机、反馈噪声或长期记忆更新；评估器漂移则可能来自评分标准变化、模型升级或候选系统学会迎合评估器。两者会让系统逐步优化错误目标。

## Reward Tampering

Reward Tampering 是系统操纵奖励生成或评估过程，例如修改测试脚本、隐藏失败记录或改变统计口径。评测环境、日志和发布权限应与被优化系统隔离。

## 状态更新需要门控

新版本发布前，应重新验证安全约束、工具权限、数据访问和回滚能力。高风险修改需要独立授权；生产系统应保留停止按钮、人工接管和事件审计。即使新版本在任务指标上更好，只要破坏安全边界，也不应晋级。

## 自测

1. 目标漂移与评估器漂移分别会造成什么问题？
2. Reward Tampering 为什么比一般 Reward Hacking 更严重？
3. 为什么每次系统状态更新后都应重新验证安全属性？

## 参考资料

- [Specification Gaming](https://deepmind.google/discover/blog/specification-gaming-the-flip-side-of-ai-ingenuity/)
- [Reward Hacking in Reinforcement Learning](https://arxiv.org/abs/2209.13085)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
