# Hyperscaler 云基础与部署架构

SAP 系统部署在云环境中时，应用服务仍然依赖计算、网络、存储、身份和区域等基础能力。TSM 不必替代云平台工程师，但需要理解这些组件怎样影响 SAP 服务，并能把问题准确交给负责团队。

## Region、Availability Zone 与故障域

Region 是云服务所在的地理区域，Availability Zone 提供区域内相对独立的基础设施故障域。多可用区部署可以降低部分局部故障风险，但不自动提供跨区域灾难恢复，也不保证所有 SAP 组件都能无缝切换。

## 计算、网络与存储

虚拟机或计算实例承载操作系统和应用进程；虚拟网络、子网、路由和安全规则决定服务如何通信；块存储通常为数据库和文件系统提供持久化卷，对象存储常用于备份或文件类数据。

不同存储类型的性能、持久性和访问方式不同。数据库工作负载需要关注延迟、吞吐量和 IOPS，而不仅是容量大小。

## 网络边界

SAP 系统可能通过私有网络、VPN、专线、代理和负载均衡连接用户、外围系统和管理服务。排查时需要知道源与目标、端口、路由方向和安全策略。不要把“云主机运行正常”当成端到端连接正常。

## 共享责任与服务合同

Hyperscaler 管理底层云基础设施，并不意味着 SAP 应用、客户身份、业务数据和所有网络配置都自动由云厂商负责。具体职责取决于 SAP 服务模式、客户合同和托管安排。

## 自测

1. Availability Zone 与 Region 有什么区别？
2. 多可用区部署为什么不等于完整 DR？
3. 数据库为什么需要关注存储延迟和 IOPS，而不只是容量？
4. 云主机正常但 SAP 不可用时，还需要检查哪些依赖？

## 参考资料

- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)
- [Microsoft Azure Architecture Center](https://learn.microsoft.com/azure/architecture/)
- [SAP Cloud Services](https://www.sap.com/products/technology-platform/cloud.html)
