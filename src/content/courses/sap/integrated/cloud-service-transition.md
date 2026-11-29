# RISE 与云服务交接：服务边界、变更和运行治理

## 交接问题

项目即将从实施转入 Run 阶段。客户认为“系统托管给 SAP 后，所有技术问题都由 SAP 处理”，但仍有自建接口、身份提供方、第三方网络和业务配置。交接时如果没有明确服务边界，事件会在客户、SAP、实施伙伴和云平台团队之间来回转派。

## 先确认服务模式

记录产品和 Edition、部署区域、服务描述、合同附件、系统清单、客户自管组件和第三方依赖。RISE、Public Edition、Private Edition 和不同托管安排的责任并不完全相同。服务名称只能帮助识别范围，不能替代具体合同和责任矩阵。

## 建立运行责任矩阵

对操作系统、数据库、SAP 应用、身份、网络、接口、备份、监控、业务配置和用户支持分别标注负责、批准、协作和知会角色。每项还应写明服务请求入口、支持窗口、严重度定义、所需证据和升级路径。

## 把监控与业务服务连接

Cloud ALM 或其他获批监控工具提供技术信号，但服务团队要将告警映射到业务流程、受影响用户和业务截止时间。告警清除后检查消息积压、批处理完成和业务单据状态，不能只看仪表盘颜色。

## 生命周期与变更安排

维护日历应列出补丁、升级、证书轮换、网络变更、容量调整和业务切换窗口。每项变更要说明业务影响、依赖、审批人、测试、回退和客户通知。客户无法直接执行的基础设施操作，应通过正式服务请求或变更渠道提出。

## 客户服务评审

定期评审包括重大事件、服务指标、容量趋势、生命周期风险、未决行动和路线图。汇报材料要区分实际数据、趋势判断和建议，明确由谁决定风险接受以及何时复查。

## 自测

1. 客户要求服务商修改操作系统参数时，如何先确认该事项是否属于合同服务范围？
2. 技术告警清除后，为什么仍需检查业务流程状态和待处理消息？
3. 月度技术评审应如何把容量风险、业务影响和行动负责人放在同一记录中？

## 关联知识点

- sap-s4hana-overview
- sap-tsm-cloud-service-model
- sap-tsm-cloud-infrastructure
- sap-tsm-lifecycle-management
- sap-tsm-operational-monitoring
- sap-tsm-customer-service-governance
- sap-cloud-alm
- sap-itsm-operations
- sap-project-delivery

## 参考资料

- [SAP S/4HANA Cloud 官方文档](https://help.sap.com/docs/SAP_S4HANA_CLOUD)
- [SAP Cloud ALM](https://help.sap.com/docs/cloud-alm)
- [SAP Business Technology Platform](https://help.sap.com/docs/btp/sap-business-technology-platform)