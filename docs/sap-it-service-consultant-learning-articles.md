# SAP IT Service Consultant 教材内容建设

更新日期：2026-11-29

## 目标范围

课程 ID：`sap-it-service-consultant`。

本次内容覆盖 39 个课程 KnowledgeNode：21 个顾问与企业应用主题、18 个 TSM 技术服务主题。文章沿用现有 `src/content/courses/sap/articles/<knowledge-node-id>.md` 路径，不改变知识点 ID、题目绑定、课程进度或阅读 URL。

SAP 课程共有 59 个节点教程文件，其中还包含 Technology Consultant、亚太客户实践等其他 SAP 专题。本文统计的 39 篇仅指 SAP IT Service Consultant 课程本身。

## 教材写作要求

文章面向真实读者阅读，不是题目解释、产品宣传或把知识点列表扩写成段落。每篇文章应围绕一个明确问题展开：

1. 从业务工作或技术现象切入，说明为什么需要理解这个主题。
2. 解释关键概念、组件和它们之间的关系。
3. 通过具体业务流程或运行场景说明机制如何发挥作用。
4. 说明常见误解、失败路径、限制和责任边界。
5. 给出实际分析或判断时需要的证据。
6. 用自测问题检查读者是否理解，而不是重复文章标题。

避免每篇文章重复使用相同的五步检查清单、空泛的“最佳实践”、无具体对象的通用案例和机械化总结。产品行为、服务范围、Edition、版本、区域和许可存在差异时，应明确说明并引用可核对的官方资料。

## 内容主题

### 顾问与企业应用（21 个节点）

- 顾问基本功、需求发现和端到端业务流程；
- S/4HANA 架构、部署形态和系统景观；
- Fit-to-Standard、SAP Activate、配置扩展与 Clean Core；
- Fiori、身份授权、集成、数据迁移和 BTP；
- 测试、Cloud ALM、ITSM、Service Management 和故障诊断；
- 安全合规、报表分析、项目交付和 SAP Business AI。

### Technical Service Management（18 个节点）

- Basis 架构、基础设施、HANA 运行和性能；
- Linux、网络、ABAP Runtime、身份安全和接口运行；
- 备份恢复、高可用、灾难恢复和业务连续性；
- 云服务责任、生命周期、监控、服务治理和 Incident/Problem/Change。

## 与题库的关系

主教程仍然与 KnowledgeNode 一对一绑定。题目用于检查概念理解和场景判断，文章负责解释机制、上下文和实际工作方式。阅读完成状态不代表知识已经掌握，题目成绩也不应替代完整阅读。

综合教程继续独立存储在 `src/content/courses/sap/integrated/`，用于串联多个知识点。它们不替代主教程，也不改变主教程的阅读进度。

## 审计

使用仓库已有的 `scripts/audit-sap-learning-content.mjs` 检查：

- 59 个 SAP KnowledgeNode 与 59 篇主教程一对一绑定；
- 文章 ID、标题、topic 和文件路径一致；
- 每篇文章具备足够正文、章节、自测和来源；
- 5 篇综合教程及其知识点关联完整。

本次变更保留现有 59 篇节点文章和 5 篇综合教程的目录与绑定关系，没有新增重复 KnowledgeNode，也没有改变课程题库结构。
