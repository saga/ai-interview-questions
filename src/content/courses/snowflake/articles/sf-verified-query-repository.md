# Verified Query Repository 与黄金问题集

业务用户问“本季度日本地区净销售额”，Cortex Analyst 生成 SQL 并返回正确结果。团队因此认为语义模型已经完成。实际上，这只验证了一条问题路径。Verified Query Repository（VQR）用于保存经业务确认的问题与 SQL，形成可复用的可信查询样例，但它不是简单的 SQL 收藏夹。

## Verified Query 的价值

一条 Verified Query 应包含真实业务问法、适用的 Semantic View、Ground Truth SQL、结果口径、验证数据和业务责任人。它可以帮助 Analyst 处理常见问法，也能作为回归评测的基础。

Ground Truth SQL 应使用 Semantic View 中定义的逻辑实体、维度和指标。若查询绕过语义层直接引用底层物理表，可能验证了 SQL，却没有验证 Analyst 实际使用的语义定义。

## 设计覆盖范围

黄金问题集不能只有最简单的成功问题。应覆盖常见业务表达、同义词、时间范围、过滤条件、不同维度组合、Join 关系和边界情况。还要包含无法回答或需要澄清的问题，例如用户没有说明币种、时间口径或统计对象。

对关键指标，应由业务 Owner 确认结果，而不是仅由数据工程师判断 SQL 可以执行。

## 评测数据与运行时指导要分开

VQR 样例可能同时参与 Analyst 指导和 Evaluation。若同一条查询既作为运行时提示又作为评测 Ground Truth，评测结果可能过于乐观。应根据当前评测机制区分指导样例、独立测试集和生产查询，固定各自版本。

## 维护与版本管理

每条样例记录验证人、数据截止时间、Semantic View 版本和最后验证时间。业务口径变化后，旧样例应标记过期或重新验证，而不是悄悄覆盖。对每次语义模型变更，运行受影响问题集并记录结果。

## 案例：新口径上线后旧问题仍然通过

财务把净销售额定义调整为扣除退款和贷项通知单，但 VQR 中的 SQL 仍使用旧公式。Analyst 继续生成看似正确的结果。解决方式是更新 Metric、标记旧样例失效、由财务 Owner 验证新结果，再运行独立评测集。

## 场景分析

财务团队把净销售额定义调整为扣除退款和贷项通知单，但 VQR 中的 Ground Truth SQL 仍使用旧公式。Analyst 继续生成看似合理的答案。应标记旧样例失效，更新 Semantic View Metric 和 Ground Truth SQL，由财务 Owner 复核，再运行独立 Evaluation 集合；不能只因为旧问题仍能执行就认为语义定义正确。

## 自测

1. 如何判断一条 Verified Query 同时验证了业务口径、Semantic View 关系和最终查询结果？
2. Semantic View 或源数据发生变更后，怎样识别需要重新验证的 VQR 条目？
3. 为什么运行时指导样例不能直接替代独立 Evaluation 测试集？
4. 财务指标口径调整时，如何更新 Ground Truth SQL、版本和业务审批记录？


## 参考资料

- [Verified Query Repository](https://docs.snowflake.com/en/user-guide/views-semantic/verified-query-repository)
- [Cortex Analyst Evaluations](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst-evaluations)
