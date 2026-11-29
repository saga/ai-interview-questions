# 一次 SAP 生产事件：从证据收集到恢复验证

## 事件背景

月结期间，多个财务用户无法完成过账，部分 Fiori 请求超时，后台作业积压。现场同时出现数据库资源告警和接口重试。此时直接重启实例或反复重放消息可能扩大影响。第一步是确认业务影响和安全的证据收集方式。

## 建立事件时间线

记录首次发生时间、受影响系统和客户端、用户/公司代码、失败业务步骤、错误信息、请求或消息 ID、近期变更和当前缓解措施。将客户陈述、监控告警和技术人员推测分开标记。根据业务截止时间、受影响范围和替代流程评估优先级。

## 按层次定位

从客户端和入口开始，确认 DNS、网络路径、负载均衡及 TLS；继续检查 ICM、Dispatcher、工作进程、Enqueue 和后台作业；再关联 HANA 租户状态、资源使用、活动语句和存储趋势。每一步都要记录观察到的结果，不要因某一层正常就跳过下一层。

## 协调服务恢复

事件负责人协调业务、Basis、数据库、网络、接口和云服务团队。若问题属于托管服务范围，先核对服务说明和责任矩阵。临时缓解措施也需要授权、影响分析和回退安排。涉及锁释放、进程终止、数据库恢复或消息重放的操作，应由获授权专家执行。

## 备份与恢复的验证

恢复方案要能回答目标恢复点、数据和日志备份链、外部备份介质、依赖服务及业务验收人。备份任务成功不是可恢复性的证明；需要定期在隔离环境执行恢复演练，记录实际 RTO/RPO、缺失数据和业务校验结果。

## 关闭事件并跟踪根因

服务恢复后，由业务角色验证关键过账和下游结果。Incident 负责恢复和沟通，Problem 负责根因分析，永久修复若影响生产配置则通过 Change 控制。最终记录时间线、影响范围、恢复证据、客户沟通、遗留风险和防复发行动。

## 值得警惕的做法

- 看到 CPU 峰值就直接要求扩容，而没有检查批处理和工作负载。
- 看到网络 Ping 成功就认定端到端连接正常。
- 备份显示成功就向客户承诺任意时间点都能恢复。
- 服务恢复后立即关闭事项，没有验证财务单据和业务积压。
- 因为是云系统就没有确认客户与服务商的操作责任。

## 自测

1. Fiori 请求超时但 HANA 健康检查正常，接下来应检查哪些组件和时间线证据？
2. 备份任务成功但日志备份中断，为什么不能承诺最近时间点恢复？
3. 临时恢复服务后，Incident、Problem 和 Change 应分别记录什么？

## 关联知识点

- sap-tsm-basis-architecture
- sap-tsm-infrastructure-foundations
- sap-tsm-hana-operations
- sap-tsm-resilience-continuity
- sap-tsm-operational-monitoring
- sap-tsm-linux-operations
- sap-tsm-network-connectivity
- sap-tsm-abap-runtime
- sap-tsm-backup-recovery
- sap-tsm-itsm-service-management
- sap-troubleshooting

## 参考资料

- [SAP HANA Platform Documentation](https://help.sap.com/docs/SAP_HANA_PLATFORM)
- [SAP Cloud ALM](https://help.sap.com/docs/cloud-alm)
- [SAP S/4HANA Cloud 官方文档](https://help.sap.com/docs/SAP_S4HANA_CLOUD)