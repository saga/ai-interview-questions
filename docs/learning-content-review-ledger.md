# 学习文章逐篇审查台账

范围：Snowflake 课程 194 篇 KnowledgeNode 独立教程，以及 8 篇综合工程教程。

状态说明：
- **已修订，待最终复核**：本轮已对正文做实质修改；仍需本地构建、严格内容审计和独立技术终审，不能视为最终通过。
- **待逐篇审查**：尚未完成全文人工审查。
- 所有文章均须检查标题、术语首次解释、机制与因果、示例结果、失败边界、自测和来源；通过自动结构检查不能代替人工终审。

## 一对一知识点教程（194 篇）

| KnowledgeNode | 文章 | 状态 |
|---|---|---|
| `snowflake-architecture` | [Snowflake 平台分层与计算存储分离](../snowflake-architecture.md) | 待逐篇审查 |
| `virtual-warehouse` | [虚拟仓库隔离、并发与成本控制](../virtual-warehouse.md) | 待逐篇审查 |
| `snowflake-data-loading` | [批量与持续数据摄取](../snowflake-data-loading.md) | 待逐篇审查 |
| `change-capture-processing` | [Streams、Tasks 与 CDC 事务语义](../change-capture-processing.md) | 已修订，待最终复核 |
| `dynamic-tables` | [Dynamic Tables 与刷新新鲜度目标](../dynamic-tables.md) | 待逐篇审查 |
| `snowflake-core-objects` | [Snowflake 核心对象与会话执行边界](../snowflake-core-objects.md) | 待逐篇审查 |
| `semi-structured-data` | [VARIANT、对象路径与半结构化数据处理](../semi-structured-data.md) | 待逐篇审查 |
| `time-travel-cloning` | [Time Travel、零拷贝克隆与数据恢复窗口](../time-travel-cloning.md) | 待逐篇审查 |
| `snowpipe-file-ingestion` | [批量加载与 Snowpipe 文件摄取](../snowpipe-file-ingestion.md) | 待逐篇审查 |
| `snowpipe-streaming` | [Snowpipe Streaming 行级摄取与交付语义](../snowpipe-streaming.md) | 已修订，待最终复核 |
| `snowpark-udf-procedures` | [SQL、Snowpark、UDF 与存储过程职责边界](../snowpark-udf-procedures.md) | 待逐篇审查 |
| `snowflake-data-products` | [Marketplace、数据共享与应用交付](../snowflake-data-products.md) | 待逐篇审查 |
| `iceberg-open-table-format` | [Apache Iceberg 与开放 Lakehouse 架构](../iceberg-open-table-format.md) | 已修订，待最终复核 |
| `iceberg-schema-partition-evolution` | [Iceberg Schema/Partition Evolution 与安全迁移](../iceberg-schema-partition-evolution.md) | 待逐篇审查 |
| `iceberg-maintenance-concurrency` | [Iceberg 快照、Compaction 与并发写入运维](../iceberg-maintenance-concurrency.md) | 待逐篇审查 |
| `snowflake-git-cli-cicd` | [Snowflake Git 集成、CLI 与环境晋级](../snowflake-git-cli-cicd.md) | 待逐篇审查 |
| `snowflake-declarative-change-management` | [CREATE OR ALTER 与数据库变更管理](../snowflake-declarative-change-management.md) | 待逐篇审查 |
| `snowflake-pipeline-observability` | [管道可观测性：事件、日志、Trace 与告警](../snowflake-pipeline-observability.md) | 待逐篇审查 |
| `cortex-llm-functions` | [Cortex LLM 函数、模型选择与成本治理](../cortex-llm-functions.md) | 待逐篇审查 |
| `cortex-search-rag` | [Cortex Search、混合检索与 RAG 质量](../cortex-search-rag.md) | 已修订，待最终复核 |
| `cortex-analyst-semantic-sql` | [Cortex Analyst、Semantic View 与 Text-to-SQL](../cortex-analyst-semantic-sql.md) | 待逐篇审查 |
| `cortex-agent-orchestration` | [Cortex Agents 的工具设计与任务编排](../cortex-agent-orchestration.md) | 已修订，待最终复核 |
| `cortex-agent-observability-mcp` | [Agent 运行证据、评测与 MCP 集成](../cortex-agent-observability-mcp.md) | 待逐篇审查 |
| `snowflake-model-finetuning` | [Snowflake ML 与模型微调的适用边界](../snowflake-model-finetuning.md) | 待逐篇审查 |
| `snowflake-coco-assisted-development` | [Snowflake CoCo 的 AI 辅助探索、编码与优化](../snowflake-coco-assisted-development.md) | 待逐篇审查 |
| `cortex-document-functions` | [Cortex 文档解析、分类与结构化抽取](../cortex-document-functions.md) | 待逐篇审查 |
| `semantic-metric-governance` | [业务语义与统一指标治理](../semantic-metric-governance.md) | 待逐篇审查 |
| `object-access-governance` | [对象权限、RBAC 与数据访问治理](../object-access-governance.md) | 待逐篇审查 |
| `warehouse-query-diagnostics` | [Warehouse、Query Profile 与成本根因诊断](../warehouse-query-diagnostics.md) | 待逐篇审查 |
| `snowflake-stages-file-formats` | [Stage 与 File Format 基础](../snowflake-stages-file-formats.md) | 待逐篇审查 |
| `snowflake-micro-partitions` | [微分区与分区裁剪基础](../snowflake-micro-partitions.md) | 待逐篇审查 |
| `copy-into-file-format-validation` | [COPY INTO 文件匹配与加载校验](../copy-into-file-format-validation.md) | 待逐篇审查 |
| `sql-transformations-basics` | [SQL 过滤、连接与聚合基础](../sql-transformations-basics.md) | 待逐篇审查 |
| `snowflake-query-history` | [查询历史与运行状态](../snowflake-query-history.md) | 待逐篇审查 |
| `snowflake-cli-deploy-basics` | [Snowflake CLI 连接与部署基础](../snowflake-cli-deploy-basics.md) | 待逐篇审查 |
| `iceberg-managed-external-basics` | [Snowflake-managed 与 external Iceberg 表](../iceberg-managed-external-basics.md) | 待逐篇审查 |
| `iceberg-metadata-refresh-basics` | [外部 Iceberg 表的元数据刷新](../iceberg-metadata-refresh-basics.md) | 待逐篇审查 |
| `iceberg-schema-evolution-basics` | [Iceberg Schema 与分区演进基础](../iceberg-schema-evolution-basics.md) | 待逐篇审查 |
| `cortex-classify-summarize-basics` | [文本分类、摘要与信息抽取](../cortex-classify-summarize-basics.md) | 待逐篇审查 |
| `cortex-prompt-output-basics` | [Prompt 输入与输出格式基础](../cortex-prompt-output-basics.md) | 待逐篇审查 |
| `semantic-view-basics` | [Semantic View 基础组成](../semantic-view-basics.md) | 待逐篇审查 |
| `cortex-search-service-basics` | [Cortex Search 服务基础配置](../cortex-search-service-basics.md) | 待逐篇审查 |
| `cortex-agent-thread-basics` | [Agent 对话线程与上下文](../cortex-agent-thread-basics.md) | 待逐篇审查 |
| `cortex-agent-tool-types` | [Agent 中 Search 与 Analyst 的区别](../cortex-agent-tool-types.md) | 待逐篇审查 |
| `cortex-agent-result-checks` | [Agent 回答与来源核对基础](../cortex-agent-result-checks.md) | 待逐篇审查 |
| `coco-data-exploration-basics` | [CoCo 辅助数据探索基础](../coco-data-exploration-basics.md) | 待逐篇审查 |
| `coco-sql-review-basics` | [CoCo 生成 SQL 的审查](../coco-sql-review-basics.md) | 待逐篇审查 |
| `coco-workflow-basics` | [CoCo 辅助开发的基本工作流](../coco-workflow-basics.md) | 待逐篇审查 |
| `postgresql-basics-connection` | [PostgreSQL 基础架构、连接与 psql](../postgresql-basics-connection.md) | 待逐篇审查 |
| `postgresql-schemas-search-path` | [PostgreSQL Schema、对象命名与 search_path](../postgresql-schemas-search-path.md) | 待逐篇审查 |
| `postgresql-types-constraints` | [PostgreSQL 数据类型、时间与完整性约束](../postgresql-types-constraints.md) | 待逐篇审查 |
| `postgresql-roles-privileges` | [PostgreSQL Roles、权限与最小权限](../postgresql-roles-privileges.md) | 待逐篇审查 |
| `postgresql-crud-upsert` | [PostgreSQL CRUD、RETURNING 与 UPSERT](../postgresql-crud-upsert.md) | 待逐篇审查 |
| `postgresql-joins-aggregation` | [PostgreSQL JOIN、聚合与结果粒度](../postgresql-joins-aggregation.md) | 待逐篇审查 |
| `postgresql-arrays-jsonb` | [PostgreSQL Arrays、JSON 与 JSONB](../postgresql-arrays-jsonb.md) | 待逐篇审查 |
| `postgresql-window-ctes-plpgsql` | [PostgreSQL 窗口函数、CTE 与 PL/pgSQL](../postgresql-window-ctes-plpgsql.md) | 待逐篇审查 |
| `postgresql-transactions-mvcc` | [PostgreSQL 事务、MVCC 与隔离级别](../postgresql-transactions-mvcc.md) | 待逐篇审查 |
| `postgresql-locks-concurrency` | [PostgreSQL 锁、死锁与并发故障处理](../postgresql-locks-concurrency.md) | 待逐篇审查 |
| `postgresql-backup-restore-pitr` | [PostgreSQL 备份、恢复与 PITR](../postgresql-backup-restore-pitr.md) | 待逐篇审查 |
| `postgresql-wal-replication-ha` | [PostgreSQL WAL、流复制与高可用](../postgresql-wal-replication-ha.md) | 待逐篇审查 |
| `postgresql-connection-pooling` | [PostgreSQL 连接管理与 PgBouncer](../postgresql-connection-pooling.md) | 待逐篇审查 |
| `postgresql-vacuum-bloat` | [PostgreSQL VACUUM、Autovacuum 与膨胀](../postgresql-vacuum-bloat.md) | 待逐篇审查 |
| `postgresql-partitioning` | [PostgreSQL 分区表与生命周期管理](../postgresql-partitioning.md) | 待逐篇审查 |
| `postgresql-catalogs-logging-monitoring` | [PostgreSQL 系统目录、日志与监控](../postgresql-catalogs-logging-monitoring.md) | 待逐篇审查 |
| `postgresql-memory-parallelism` | [PostgreSQL 内存配置、I/O 与并行查询](../postgresql-memory-parallelism.md) | 待逐篇审查 |
| `postgresql-explain-plans-statistics` | [PostgreSQL EXPLAIN、统计信息与计划诊断](../postgresql-explain-plans-statistics.md) | 待逐篇审查 |
| `postgresql-index-strategies` | [PostgreSQL 索引类型与设计策略](../postgresql-index-strategies.md) | 待逐篇审查 |
| `postgresql-query-patterns-extensions` | [PostgreSQL 查询模式、全文搜索与扩展](../postgresql-query-patterns-extensions.md) | 待逐篇审查 |
| `enterprise-data-zones` | [Raw、Conformed 与 Curated 数据分层](../enterprise-data-zones.md) | 待逐篇审查 |
| `dimensional-modeling` | [事实粒度、维度建模与连接基数](../dimensional-modeling.md) | 待逐篇审查 |
| `historical-data-strategy` | [长期业务历史、恢复窗口与回补](../historical-data-strategy.md) | 已修订，待最终复核 |
| `semantic-layer-design` | [Snowflake 语义层与统一业务指标](../semantic-layer-design.md) | 待逐篇审查 |
| `data-governance-access-control` | [数据平台 RBAC、脱敏与行级治理](../data-governance-access-control.md) | 待逐篇审查 |
| `sql-release-engineering` | [SQL 定义版本控制与环境发布](../sql-release-engineering.md) | 待逐篇审查 |
| `incremental-pipeline-reliability` | [增量管道幂等、去重与迟到数据](../incremental-pipeline-reliability.md) | 已修订，待最终复核 |
| `data-quality-testing` | [分层数据质量门禁与批次对账](../data-quality-testing.md) | 待逐篇审查 |
| `warehouse-cost-optimization` | [仓库成本诊断与运行约束](../warehouse-cost-optimization.md) | 待逐篇审查 |
| `data-observability-lineage` | [数据新鲜度、执行证据与血缘](../data-observability-lineage.md) | 待逐篇审查 |
| `iceberg-external-catalog-integration` | [Iceberg Catalog、外部引擎与权限边界](../iceberg-external-catalog-integration.md) | 待逐篇审查 |
| `iceberg-metadata-files-manifests` | [Iceberg Metadata、Manifest 与快照读取路径](../iceberg-metadata-files-manifests.md) | 待逐篇审查 |
| `iceberg-write-mode-conflict` | [Iceberg 写入并发、提交冲突与重试策略](../iceberg-write-mode-conflict.md) | 待逐篇审查 |
| `iceberg-migration-validation` | [Iceberg 迁移验收、双读对账与回滚窗口](../iceberg-migration-validation.md) | 待逐篇审查 |
| `cortex-model-task-selection` | [Cortex 任务型函数与通用模型调用选型](../cortex-model-task-selection.md) | 待逐篇审查 |
| `cortex-sql-generation-guardrails` | [生成 SQL 的权限、成本与结果校验](../cortex-sql-generation-guardrails.md) | 待逐篇审查 |
| `cortex-embedding-model-evaluation` | [检索表示质量、召回评估与查询集设计](../cortex-embedding-model-evaluation.md) | 待逐篇审查 |
| `cortex-ml-feature-pipeline` | [Snowflake ML 特征构建、训练集时点与数据泄漏](../cortex-ml-feature-pipeline.md) | 待逐篇审查 |
| `cortex-search-index-refresh-security` | [Cortex Search 索引刷新、权限过滤与新鲜度](../cortex-search-index-refresh-security.md) | 待逐篇审查 |
| `cortex-analyst-test-suite` | [Cortex Analyst 金标准问题集与 Text-to-SQL 回归](../cortex-analyst-test-suite.md) | 待逐篇审查 |
| `semantic-view-relationship-join-path` | [Semantic View 关系路径、Join 基数与指标粒度](../semantic-view-relationship-join-path.md) | 待逐篇审查 |
| `cortex-agent-planning-tool-selection` | [Agent 任务拆分、工具选择与停止条件](../cortex-agent-planning-tool-selection.md) | 待逐篇审查 |
| `cortex-agent-state-context` | [Agent 状态、上下文压缩与可恢复执行](../cortex-agent-state-context.md) | 待逐篇审查 |
| `cortex-agent-permission-boundary` | [Agent 工具授权、用户身份与最小权限](../cortex-agent-permission-boundary.md) | 待逐篇审查 |
| `cortex-agent-evaluation` | [Agent 端到端任务评测、工具轨迹与回归](../cortex-agent-evaluation.md) | 待逐篇审查 |
| `cortex-agent-failure-recovery` | [Agent 工具失败、补偿、幂等与人工接管](../cortex-agent-failure-recovery.md) | 待逐篇审查 |
| `coco-repo-context` | [CoCo 仓库上下文、对象依赖与变更范围](../coco-repo-context.md) | 待逐篇审查 |
| `coco-sql-debug-optimization` | [CoCo SQL 排障、Query Profile 与性能假设验证](../coco-sql-debug-optimization.md) | 待逐篇审查 |
| `coco-change-safety-review` | [CoCo 生成变更的差异审查、测试与安全门禁](../coco-change-safety-review.md) | 待逐篇审查 |
| `coco-data-exploration` | [CoCo 辅助数据探索、采样偏差与结论边界](../coco-data-exploration.md) | 待逐篇审查 |
| `coco-workflow-governance` | [CoCo 工作流治理、版本记录与可审计交付](../coco-workflow-governance.md) | 待逐篇审查 |
| `snowflake-guide-itd` | [ITD 端到端数据管道](../snowflake-guide-itd.md) | 待逐篇审查 |
| `snowflake-guide-notebooks` | [Snowflake Notebooks 与 Snowpark 工程化](../snowflake-guide-notebooks.md) | 待逐篇审查 |
| `snowflake-guide-task-dag` | [Task DAG 与任务管理 API](../snowflake-guide-task-dag.md) | 待逐篇审查 |
| `snowflake-guide-dynamic-tables` | [Dynamic Tables 与 Streams/Tasks 选型](../snowflake-guide-dynamic-tables.md) | 已修订，待最终复核 |
| `snowflake-guide-cicd` | [Snowflake CLI、Git 与 Notebook CI/CD](../snowflake-guide-cicd.md) | 待逐篇审查 |
| `snowflake-guide-dcm` | [DCM Projects 声明式变更管理](../snowflake-guide-dcm.md) | 待逐篇审查 |
| `snowflake-guide-streamlit-runtime` | [Streamlit Warehouse Runtime 与 Container Runtime](../snowflake-guide-streamlit-runtime.md) | 已修订，待最终复核 |
| `snowflake-guide-interactive-bi` | [Interactive Warehouse 实时 BI 读写分离](../snowflake-guide-interactive-bi.md) | 待逐篇审查 |
| `snowflake-guide-performance-slo` | [以 SLO 与基线驱动性能工程](../snowflake-guide-performance-slo.md) | 待逐篇审查 |
| `snowflake-guide-query-diagnostics` | [Query Profile 与弹性计算取舍](../snowflake-guide-query-diagnostics.md) | 待逐篇审查 |
| `snowflake-guide-finops` | [成本归因、预算护栏与 FinOps 闭环](../snowflake-guide-finops.md) | 待逐篇审查 |
| `snowflake-guide-security` | [网络边界、身份认证与外部数据通路](../snowflake-guide-security.md) | 待逐篇审查 |
| `snowflake-guide-least-privilege` | [最小权限角色与受控写入入口](../snowflake-guide-least-privilege.md) | 待逐篇审查 |
| `snowflake-guide-pipeline-auditor` | [Pipeline Auditor 与结构化健康检查](../snowflake-guide-pipeline-auditor.md) | 待逐篇审查 |
| `snowflake-guide-operations` | [运行准备度、告警与持续改进](../snowflake-guide-operations.md) | 待逐篇审查 |
| `snowflake-guide-reliability` | [数据契约、Schema 漂移与幂等恢复](../snowflake-guide-reliability.md) | 待逐篇审查 |
| `snowflake-guide-disaster-recovery` | [跨区域恢复与业务连续性](../snowflake-guide-disaster-recovery.md) | 待逐篇审查 |
| `snowflake-guide-semantic-eval` | [Semantic View 与 Cortex Agent 评测晋级门禁](../snowflake-guide-semantic-eval.md) | 待逐篇审查 |
| `snowflake-guide-native-app` | [Native App 安装、引用与消费者授权](../snowflake-guide-native-app.md) | 待逐篇审查 |
| `snowflake-guide-coco` | [CoCo 辅助构建端到端数据与 AI 应用](../snowflake-guide-coco.md) | 待逐篇审查 |
| `sf-am-agent-architecture` | [资产管理多 Agent 架构与工具选型](../sf-am-agent-architecture.md) | 待逐篇审查 |
| `sf-am-semantic-lineage` | [资产管理语义视图、数据模型与血缘](../sf-am-semantic-lineage.md) | 待逐篇审查 |
| `sf-am-portfolio-analytics` | [持仓、估值、基准与组合表现](../sf-am-portfolio-analytics.md) | 待逐篇审查 |
| `sf-am-attribution-factors` | [绩效归因、因子暴露与市场状态](../sf-am-attribution-factors.md) | 待逐篇审查 |
| `sf-am-research-rag` | [研究 Copilot、Cortex Search 与投资备忘录](../sf-am-research-rag.md) | 待逐篇审查 |
| `sf-am-risk-compliance` | [风险、合规、ESG 与政策驱动检查](../sf-am-risk-compliance.md) | 待逐篇审查 |
| `sf-am-middle-office` | [中后台运营：NAV、结算与对账](../sf-am-middle-office.md) | 待逐篇审查 |
| `sf-am-portfolio-modelling` | [组合构建、优化、回测与压力测试](../sf-am-portfolio-modelling.md) | 待逐篇审查 |
| `sf-am-credit-private-markets` | [私募信贷、私募股权与信用风险分析](../sf-am-credit-private-markets.md) | 待逐篇审查 |
| `sf-am-agent-governance` | [Agent 评测、审计、权限与生产治理](../sf-am-agent-governance.md) | 待逐篇审查 |
| `snowflake-coco-semantic-patterns` | [Semantic View 高级建模与诊断](../snowflake-coco-semantic-patterns.md) | 待逐篇审查 |
| `snowflake-coco-analyst-chat` | [Cortex Analyst 与数据问答应用](../snowflake-coco-analyst-chat.md) | 待逐篇审查 |
| `snowflake-coco-ontology-stack` | [Ontology-on-Snowflake 分层设计](../snowflake-coco-ontology-stack.md) | 待逐篇审查 |
| `snowflake-coco-dynamic-tables` | [Dynamic Tables 生产选型与诊断](../snowflake-coco-dynamic-tables.md) | 待逐篇审查 |
| `snowflake-coco-dbt-modeling` | [dbt 自动化建模与验证](../snowflake-coco-dbt-modeling.md) | 待逐篇审查 |
| `snowflake-coco-rbac` | [Snowflake RBAC 分层与最小权限](../snowflake-coco-rbac.md) | 待逐篇审查 |
| `snowflake-coco-snowpipe-bcdr` | [Snowpipe 业务连续性与灾难恢复](../snowflake-coco-snowpipe-bcdr.md) | 待逐篇审查 |
| `snowflake-coco-openflow-private-link` | [OpenFlow on SPCS 的私网连接](../snowflake-coco-openflow-private-link.md) | 待逐篇审查 |
| `snowflake-coco-sap-bdc` | [SAP BDC Zero-Copy Connector 生命周期](../snowflake-coco-sap-bdc.md) | 待逐篇审查 |
| `snowflake-coco-model-availability` | [Cortex 模型可用性与 CoCo 技能执行边界](../snowflake-coco-model-availability.md) | 待逐篇审查 |
| `snowflake-editions-basics` | [Snowflake Edition 与功能可用性](../snowflake-editions-basics.md) | 待逐篇审查 |
| `snowflake-warehouse-configurations` | [仓库规模、扩缩容与自动暂停](../snowflake-warehouse-configurations.md) | 待逐篇审查 |
| `snowflake-table-types` | [Permanent、Temporary、Transient 与 Iceberg 表](../snowflake-table-types.md) | 待逐篇审查 |
| `snowflake-view-types` | [Standard、Secure 与 Materialized View](../snowflake-view-types.md) | 待逐篇审查 |
| `snowflake-session-context-parameters` | [Session、Context 与参数优先级](../snowflake-session-context-parameters.md) | 待逐篇审查 |
| `snowflake-application-ai-features` | [Snowpark、Notebooks、Streamlit、Cortex 与 ML](../snowflake-application-ai-features.md) | 待逐篇审查 |
| `snowflake-object-functions-procedures-pipes` | [UDF、Stored Procedure 与 Pipe 的用途](../snowflake-object-functions-procedures-pipes.md) | 待逐篇审查 |
| `snowflake-coco-development-assistance` | [CoCo 辅助开发的基本工作流](../snowflake-coco-development-assistance.md) | 待逐篇审查 |
| `snowflake-authentication-methods` | [MFA、SSO、OAuth 与 Key-pair 认证](../snowflake-authentication-methods.md) | 待逐篇审查 |
| `snowflake-role-hierarchy-grants` | [系统角色、自定义角色与授权层级](../snowflake-role-hierarchy-grants.md) | 待逐篇审查 |
| `snowflake-masking-tagging-policies` | [掩码策略、对象标签与数据分类](../snowflake-masking-tagging-policies.md) | 待逐篇审查 |
| `snowflake-resource-monitoring-account-usage` | [Resource Monitor 与 ACCOUNT_USAGE](../snowflake-resource-monitoring-account-usage.md) | 待逐篇审查 |
| `snowflake-connectors-integrations` | [Snowflake 驱动、Connector 与 Integration](../snowflake-connectors-integrations.md) | 待逐篇审查 |
| `snowflake-data-unloading` | [COPY INTO 导出与数据卸载](../snowflake-data-unloading.md) | 待逐篇审查 |
| `snowflake-caching` | [Query Result、Metadata 与 Warehouse Cache](../snowflake-caching.md) | 待逐篇审查 |
| `snowflake-query-optimization-services` | [Clustering、Search Optimization、Query Acceleration 与 Materialized View](../snowflake-query-optimization-services.md) | 待逐篇审查 |
| `snowflake-data-sharing-reader-accounts` | [Provider、Consumer、Share 与 Reader Account](../snowflake-data-sharing-reader-accounts.md) | 待逐篇审查 |
| `snowflake-marketplace-native-apps` | [Marketplace Listing、Clean Rooms 与 Native Apps](../snowflake-marketplace-native-apps.md) | 待逐篇审查 |
| `sf-demo-notebooks-workspace` | [Snowflake Notebooks 工作区与交互执行](../sf-demo-notebooks-workspace.md) | 待逐篇审查 |
| `sf-demo-sql-python-interop` | [SQL 与 Python 的协同分析](../sf-demo-sql-python-interop.md) | 待逐篇审查 |
| `sf-demo-snowpark-dataframe` | [Snowpark DataFrame 转换与优化](../sf-demo-snowpark-dataframe.md) | 待逐篇审查 |
| `sf-demo-data-pipeline` | [端到端数据工程管道](../sf-demo-data-pipeline.md) | 待逐篇审查 |
| `sf-demo-pipeline-observability` | [数据管道可观测性与告警](../sf-demo-pipeline-observability.md) | 待逐篇审查 |
| `sf-demo-warehouse-utilization` | [Warehouse 利用率、并发与容量](../sf-demo-warehouse-utilization.md) | 待逐篇审查 |
| `sf-demo-query-profile` | [Query Profile 与 SQL 性能诊断](../sf-demo-query-profile.md) | 待逐篇审查 |
| `sf-demo-query-cost` | [Query Cost Monitoring 与费用归因](../sf-demo-query-cost.md) | 待逐篇审查 |
| `sf-demo-query-cache` | [查询缓存效果与性能验证](../sf-demo-query-cache.md) | 待逐篇审查 |
| `sf-demo-feature-store` | [Snowflake Feature Store 特征管理](../sf-demo-feature-store.md) | 待逐篇审查 |
| `sf-demo-model-registry` | [Snowflake Model Registry 与模型生命周期](../sf-demo-model-registry.md) | 待逐篇审查 |
| `sf-demo-cortex-functions` | [Cortex LLM 函数与任务选型](../sf-demo-cortex-functions.md) | 待逐篇审查 |
| `sf-demo-document-ai` | [文档解析与结构化抽取](../sf-demo-document-ai.md) | 待逐篇审查 |
| `sf-demo-cortex-search-rag` | [Cortex Search、检索与 RAG](../sf-demo-cortex-search-rag.md) | 待逐篇审查 |
| `sf-demo-semantic-analyst` | [Semantic Views 与 Cortex Analyst](../sf-demo-semantic-analyst.md) | 待逐篇审查 |
| `sf-demo-cortex-agents` | [Cortex Agents 工具编排与边界](../sf-demo-cortex-agents.md) | 待逐篇审查 |
| `sf-demo-agentic-analytics` | [Agentic Analytics 端到端分析](../sf-demo-agentic-analytics.md) | 待逐篇审查 |
| `sf-demo-streamlit-app` | [Streamlit in Snowflake 数据应用](../sf-demo-streamlit-app.md) | 待逐篇审查 |
| `sf-demo-data-sharing` | [数据共享与应用交付](../sf-demo-data-sharing.md) | 待逐篇审查 |
| `sf-demo-role-auditing` | [RBAC、MFA 审计与数据访问控制](../sf-demo-role-auditing.md) | 待逐篇审查 |
| `sf-demo-files-stages` | [Stage、文件与数据摄取边界](../sf-demo-files-stages.md) | 待逐篇审查 |
| `sf-demo-external-access` | [外部访问集成与端点安全](../sf-demo-external-access.md) | 待逐篇审查 |
| `sf-demo-udf-procedure` | [UDF、存储过程与语言运行时](../sf-demo-udf-procedure.md) | 待逐篇审查 |
| `sf-demo-git-workspaces` | [Snowflake Workspaces 与 Git 协作](../sf-demo-git-workspaces.md) | 待逐篇审查 |
| `sf-demo-cicd-release` | [Snowflake CLI、CI/CD 与发布门禁](../sf-demo-cicd-release.md) | 待逐篇审查 |
| `sf-demo-container-runtime` | [Snowflake Container Runtime 与依赖管理](../sf-demo-container-runtime.md) | 待逐篇审查 |
| `sf-demo-schema-change` | [Schema Change Tracker 与兼容性](../sf-demo-schema-change.md) | 待逐篇审查 |
| `sf-demo-scheduled-query` | [定时查询、报告和告警调度](../sf-demo-scheduled-query.md) | 已修订，待最终复核 |
| `sf-demo-anomaly-detection` | [异常检测与 Cortex ML Functions](../sf-demo-anomaly-detection.md) | 待逐篇审查 |
| `sf-demo-eda-visualization` | [EDA、可视化与数据故事](../sf-demo-eda-visualization.md) | 待逐篇审查 |
| `snowflake-sql-foundations` | [SQL 基础语义、类型与对象边界](../snowflake-sql-foundations.md) | 待逐篇审查 |
| `snowflake-query-joins-aggregation` | [JOIN、聚合与结果粒度](../snowflake-query-joins-aggregation.md) | 待逐篇审查 |
| `snowflake-window-ctes` | [窗口函数、CTE 与分阶段 SQL](../snowflake-window-ctes.md) | 待逐篇审查 |
| `snowflake-dml-data-correctness` | [DML、MERGE 与数据质量保证](../snowflake-dml-data-correctness.md) | 待逐篇审查 |
| `snowflake-transactions-concurrency` | [事务边界与并发数据修改](../snowflake-transactions-concurrency.md) | 待逐篇审查 |
| `snowflake-query-profile-troubleshooting` | [Query Profile 与查询根因诊断](../snowflake-query-profile-troubleshooting.md) | 待逐篇审查 |
| `snowflake-layout-performance-patterns` | [表布局、微分区与性能优化选择](../snowflake-layout-performance-patterns.md) | 待逐篇审查 |

## 综合工程教程（8 篇）

| 教程 ID | 文章 | 状态 |
|---|---|---|
| `integrated-enterprise-data-platform` | [从业务系统到分析平台：企业数据平台端到端架构](../integrated/integrated-enterprise-data-platform.md) | 待逐篇审查 |
| `integrated-reliable-elt-pipeline` | [构建可靠的 ELT 数据管道：从文件接入到可验证的数据集](../integrated/integrated-reliable-elt-pipeline.md) | 待逐篇审查 |
| `integrated-cdc-real-time-pipeline` | [构建 CDC 实时数据链路：PostgreSQL 到 Snowflake](../integrated/integrated-cdc-real-time-pipeline.md) | 待逐篇审查 |
| `integrated-data-governance-security` | [企业数据治理与访问控制：从数据库权限到数据消费契约](../integrated/integrated-data-governance-security.md) | 待逐篇审查 |
| `integrated-performance-finops` | [分析平台性能与 FinOps：从查询诊断到容量和成本治理](../integrated/integrated-performance-finops.md) | 待逐篇审查 |
| `integrated-lakehouse-iceberg` | [Lakehouse 生产实践：围绕 Apache Iceberg 设计开放数据架构](../integrated/integrated-lakehouse-iceberg.md) | 待逐篇审查 |
| `integrated-data-products-sharing` | [把数据做成产品：语义指标、共享、应用和消费契约](../integrated/integrated-data-products-sharing.md) | 待逐篇审查 |
| `integrated-enterprise-ai-data-app` | [构建企业 AI 数据应用：RAG、Text-to-SQL 与 Agent 的组合架构](../integrated/integrated-enterprise-ai-data-app.md) | 待逐篇审查 |

## 本轮已修订范围

本轮实质改写了 10 篇节点教程：
- `change-capture-processing.md`：已修订正文；待最终构建和独立复核。
- `snowpipe-streaming.md`：已修订正文；待最终构建和独立复核。
- `iceberg-open-table-format.md`：已修订正文；待最终构建和独立复核。
- `cortex-search-rag.md`：已修订正文；待最终构建和独立复核。
- `cortex-agent-orchestration.md`：已修订正文；待最终构建和独立复核。
- `historical-data-strategy.md`：已修订正文；待最终构建和独立复核。
- `incremental-pipeline-reliability.md`：已修订正文；待最终构建和独立复核。
- `snowflake-guide-dynamic-tables.md`：已修订正文；待最终构建和独立复核。
- `snowflake-guide-streamlit-runtime.md`：已修订正文；待最终构建和独立复核。
- `sf-demo-scheduled-query.md`：已修订正文；待最终构建和独立复核。

**进度口径：** 当前不能将剩余文章计为已审。台账保留逐篇状态，后续每篇完成全文审查后再更新状态，并记录需要核实的事实或来源缺口。
