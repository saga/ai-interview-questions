# Cortex Search 索引刷新与数据新鲜度

## 原始文档已更新，为什么 Agent 仍然引用旧政策

政策团队发布新版本，但 Cortex Search 结果仍引用旧条款。需要区分源表更新时间、索引刷新状态和请求时过滤条件。源数据变化不会让所有搜索结果在同一瞬间自动变成新版本。

## 刷新机制

Cortex Search Service 根据源查询和刷新配置维护索引。数据变更可能通过增量刷新处理；服务也可能按内部策略执行完整索引构建。具体刷新行为、限制和参数应以当前文档为准，不能把刷新目标理解为严格的实时 SLA。

## 版本治理

每份政策保留文档 ID、版本、生效日期和状态。查询时过滤只返回当前有效版本；索引刷新后用已知查询集验证新版本可召回、旧版本不会误导。必要时保留历史文档用于审计，但应明确其状态。

## 监控

观察服务刷新历史、索引构建状态、请求日志和结果元数据。若用户仍收到旧答案，先确认源表数据是否正确，再检查索引是否更新、过滤是否正确以及 Agent 是否缓存了旧结果。

## 自测

1. 源表更新为什么不等于索引立即完成更新？
2. 如何同时保留历史政策用于审计，又避免检索时返回过期政策？
3. 旧答案可能来自索引、过滤还是应用缓存，如何区分？

## 参考资料

- [Cortex Search Service Refresh](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-refresh)
- [Monitor Cortex Search](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-search/cortex-search-monitor)

## 如何定位旧内容从哪里来

用户看到旧政策时，按顺序核对源表版本、生效状态过滤、Cortex Search 刷新历史、请求日志和应用缓存。若源表本身仍有旧版本标记为有效，问题在数据治理；若源表已正确但索引尚未刷新，问题在索引新鲜度；若检索结果已是新版本但回答仍引用旧内容，则应检查 Agent 对话缓存或引用拼接逻辑。
