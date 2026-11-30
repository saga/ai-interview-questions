# 数据保留、删除与 Time Travel 的治理边界

## 学习目标
区分业务不可见、逻辑删除、恢复窗口结束和全链路处置完成，并能设计删除验证流程。

## 为什么 DELETE 不等于彻底销毁
客户提出删除请求，数据团队执行 DELETE，当前表已看不到记录。合规团队继续追问：Time Travel 中是否仍可恢复？Fail-safe 是否仍保留？克隆、导出、共享和下游副本是否也已处理？这些是不同状态，不能用一次 SQL 成功代替全链路删除证明。

## Time Travel 与 Fail-safe 的区别
Time Travel 允许在保留窗口内查询历史数据、创建历史克隆或恢复。Fail-safe 是额外的平台灾难恢复保护，不是普通用户随时查询的归档区。两者都不代表删除后立即物理销毁。保留期取决于表类型、Edition 和对象配置；Permanent、Transient、Temporary 表在恢复能力上不同，Iceberg 还涉及外部 Catalog 和存储责任。

## 定义数据生命周期状态
企业可以把数据状态定义为 Active、Restricted、Pending Deletion、Logical Deleted、Retention Expired 和 Disposal Verified。这些是治理流程状态，不是 Snowflake 内置枚举。每个状态都要有触发条件、责任人、允许操作和证据。

## 全链路删除流程
识别主表、克隆、物化结果、Stage 文件、共享对象、导出文件、下游仓库和备份。执行后验证当前查询不可见、下游任务不会重新写回已删除数据，并保留请求编号、对象清单、Query ID 和复核人。若存在合法保留要求，应由法务、隐私和业务 Owner 确认隔离与到期处置，而非由工程师自行判断。

## 常见误区
认为 DELETE 等于物理销毁；把 Fail-safe 当业务备份；忽略克隆和卸载文件；不检查下游重载；把法规判断交给 DBA。

## 场景推演：生产数据中的边界与验证

假设客户提出删除请求，业务系统先将客户标记为不可用，Snowflake 中的当前记录随后执行 DELETE，但历史版本仍可能处于 Time Travel 保留窗口，克隆对象或下游导出也可能保留副本。治理团队不能把 DELETE 成功当作删除完成；应逐项检查主表、克隆、共享对象、下游数据产品和外部落地文件，记录各自的处置责任、完成时间与证据，再由数据保护负责人确认例外和保留义务。

## 自测
1. 当前表查不到记录，为什么仍不能证明删除请求完整完成？
2. Time Travel 与 Fail-safe 的目的有什么区别？为什么不能把它们当成合规归档？
3. 删除请求与交易记录留存要求冲突时，技术团队应先做什么？

## 参考资料
- [Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel)
- [Fail-safe](https://docs.snowflake.com/en/user-guide/data-failsafe)