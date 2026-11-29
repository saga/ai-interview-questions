# S/4HANA 转换工具与技术准备

从 SAP ECC 转换到 S/4HANA，不是简单升级数据库或替换用户界面。项目需要评估业务数据、简化项、自定义代码、接口、基础设施和切换策略。技术工具提供分析和执行支持，但不能替代业务决策与完整测试。

## 先判断转换路径

项目可能涉及系统转换、全新实施或选择性数据迁移。不同路径对历史数据、流程重设计、自定义代码和停机安排有不同影响。路径选择需要结合当前系统状态、业务目标和约束。

## 常见工具各自解决什么问题

- **SAP Readiness Check**：帮助评估现有系统与目标版本相关的准备情况和影响项。
- **Maintenance Planner**：用于规划维护和技术组件相关的目标栈。
- **Simplification Item Check**：检查与 S/4HANA 简化项相关的准备问题。
- **Custom Code Analysis**：识别自定义代码与目标版本的兼容性和适配工作。
- **SUM/DMO**：在适用场景中支持软件更新和数据库迁移等技术执行步骤。

工具的适用范围、前置条件和版本支持需要按当前 SAP 文档确认。

## 报告不是项目结论

Readiness Check 发现的问题需要被分类、分配责任人并形成处理计划。自定义代码分析结果需要开发团队评估，业务简化项需要流程所有者确认，基础设施建议需要架构和服务团队评估。

## 切换和回退限制

转换前要演练停机、数据校验、接口暂停和恢复、用户验证及业务连续性。系统转换完成后若已产生新业务交易，回退可能涉及数据协调，不一定是简单恢复旧系统快照。

## 自测

1. 为什么 Readiness Check 不能代替完整转换测试？
2. Maintenance Planner 与 SUM/DMO 的职责有什么区别？
3. 自定义代码分析结果应由哪些角色共同评估？
4. 为什么转换后的回退可能涉及业务数据协调？

## 参考资料

- [SAP Readiness Check](https://support.sap.com/en/offerings-programs/sap-readiness-check.html)
- [SAP Maintenance Planner](https://support.sap.com/en/alm/maintenance-planner.html)
- [SAP Product Availability Matrix](https://support.sap.com/pam)
