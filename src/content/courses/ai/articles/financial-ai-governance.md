# 金融服务中的 AI 治理

在金融服务中，AI 系统可能影响授信、欺诈调查、客户沟通、交易运营和合规审查。模型回答“看起来合理”并不等于系统可以据此自动采取行动。治理设计首先要回答：错误会影响谁、造成多大损失，以及谁对结果负责。

## 按影响划分自动化边界

低风险的内部摘要可以允许模型自动生成，并由用户按需查看来源；客户沟通、账户变更或交易相关操作则需要更严格的证据、权限和审批。重要的不是把所有模型统一设为“必须人工确认”，而是根据操作影响、可逆性和外部影响分级。

高影响决策应保留明确责任主体。模型可以整理材料、指出异常和提出建议，但不能在没有授权的情况下替代审批人或受监管的确定性规则。

## 证据和版本要能追溯

对每次输出，至少要能记录模型和 Prompt 版本、输入证据、检索文档版本、工具调用、审批记录和最终操作。这样发生争议时，才能重建“当时系统看到了什么、用了什么规则、谁批准了什么”。

日志本身也需要保护：不能因为审计就无限复制客户敏感数据。应采用数据最小化、访问控制、保留期限和脱敏策略。

## 模型风险管理不能只做上线前评估

模型和数据会变化，用户行为也会变化。上线后应监控错误、偏差、拒答、异常工具调用、人工推翻率和业务指标。发生漂移时要能降级、回滚或关闭模型路径。

## 自测

1. 为什么金融服务中的自动化边界应按影响和可逆性分级？
2. 为何需要记录输入证据、模型版本和审批过程？
3. 上线后哪些信号可能表明模型风险正在变化？

## 参考资料

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Federal Reserve SR 11-7: Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm)
- [Financial Stability Board: The Financial Stability Implications of Artificial Intelligence](https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/)
