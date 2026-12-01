# 数据平台 SLO、数据新鲜度与服务责任

Snowflake 查询能正常执行，但交易数据比约定晚了两小时，风险模型无法按时计算。基础设施可用性并不等于数据服务可用性。数据平台 SLO 应覆盖业务可用、数据新鲜度、完整性、正确性和恢复能力，而不只是 Warehouse 是否在线。

## 定义用户能感知的服务指标

常见指标包括：

- **Availability**：消费者能否完成关键查询或数据产品访问；
- **Freshness**：数据相对源端的延迟；
- **Completeness**：预期批次或记录是否到齐；
- **Correctness**：对账结果和业务规则是否通过；
- **Latency**：查询或数据产品响应时间。

每项指标都要定义计算窗口、数据来源、允许例外和责任人。不能只写“数据每天更新”，应明确截止时间、时区和迟到数据处理规则。

## SLO 与业务截止时间绑定

例如日终持仓数据产品要求在 08:00 前完成刷新，关键账户覆盖率达到目标，金额与源端控制数在容差内，消费者查询在规定延迟内返回。若源系统延迟导致完整性未达标，应将产品标记为 provisional 并通知消费者，而不是发布看似完整的数字。

SLO 不一定追求 100%。需要定义错误预算、告警阈值和业务降级方案。对某些报表，延迟数据可以展示但必须标注；对监管报送数据，可能需要停止发布并升级。

## 责任和监控

将数据产品 Owner、管道 Owner、平台 Owner 和消费者责任写入服务目录。监控同时覆盖 Task/Refresh 状态、数据批次水位、质量结果和查询体验。告警要能定位责任人和下一步动作。

当 SLO 未达到时，应能区分源系统延迟、摄取失败、转换错误、权限变化和查询性能问题。不同原因对应不同处理团队，不能都升级给 Snowflake 平台管理员。

## 自测

1. SLO 是否对应用户可感知的业务服务？
2. Freshness 与 Completeness 是否分别定义？
3. 未达标时是否有 provisional、降级或停止发布规则？
4. 每个指标是否有 Owner、告警和恢复动作？

## 参考资料

- [Dynamic Tables Monitoring](https://docs.snowflake.com/en/user-guide/dynamic-tables/monitoring)
- [Data Quality Introduction](https://docs.snowflake.com/en/user-guide/data-quality-intro)
