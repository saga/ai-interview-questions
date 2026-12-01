# Resource Monitor 与预算控制的区别

团队为 ETL Warehouse 设置 Resource Monitor，达到阈值后暂停仓库。月底账单仍然超过预算，因为 Snowpipe、自动聚簇、Search Optimization 或其他 Serverless 能力也产生费用。Resource Monitor 不是覆盖整个账户所有成本的总预算系统。

## Resource Monitor 管什么

Resource Monitor 主要用于监控和控制 Warehouse 的 Credit 使用，可设置阈值和通知/暂停动作。不同账户级、仓库级配置的作用范围不同；它不能被当成所有 Serverless 功能、存储和数据传输的统一硬性预算。

暂停动作也可能影响正在运行的业务。对生产 Warehouse，应考虑任务完成状态、数据批次、消费者 SLA 和恢复流程，不能把达到阈值后自动暂停当作没有副作用的成本控制。

## Budget 与成本监控

Snowflake Budgets 或成本管理能力可覆盖更广的资源类别，适合按预算对象和时间窗口监控。可用能力、对象范围和通知方式需要按账户 Edition 与当前产品文档核实。企业还应在外部 FinOps 系统中整合云账单、Snowflake 计量和业务成本中心。

## 分层成本控制

Warehouse 级设置自动暂停和 Resource Monitor；账户级监控预算与异常；外部 FinOps 平台统一汇总 Warehouse、Serverless、Storage 和 Transfer；业务 Owner 对单位成本和异常解释负责。

不要把告警阈值误认为实时硬性账单上限。计量视图可能存在刷新延迟，通知也需要时间传递。应结合使用趋势和业务容量提前预警。

## 案例：月度预算超支但 Warehouse 监控正常

财务团队希望月度 Snowflake 费用不超过预算。Resource Monitor 的额度和通知适合控制指定 Warehouse 的 Credit 消耗，但不能覆盖所有 Serverless 服务和云服务费用。应先定义成本范围，再分别配置 Warehouse 监控、Account Usage 成本分析和预算告警；验证触发阈值、通知接收人及 suspend 行为。

## 场景分析

Warehouse Resource Monitor 显示月度额度没有超限，但账户账单仍超过预算。排查发现 Snowpipe、自动聚簇和 Serverless Task 也产生了 Credits。应分别读取 Warehouse 和 Serverless 计量，明确预算范围和数据延迟，再设置服务级告警与 Owner。不要把 Resource Monitor 当作覆盖所有 Snowflake 成本的硬性账户上限。

## 自测

1. 是否区分 Warehouse 控制与账户总成本监控？
2. 是否覆盖 Serverless、Storage 和 Transfer？
3. 暂停动作是否会造成批次部分完成？
4. 是否明确预算视图的数据延迟和责任人？

## 参考资料

- [Resource Monitors](https://docs.snowflake.com/en/user-guide/resource-monitors)
- [Budgets](https://docs.snowflake.com/en/user-guide/budgets)
- [Cost Management](https://docs.snowflake.com/en/user-guide/cost-management)
