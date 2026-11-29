# 学习文章逐篇审查台账

范围：Snowflake 课程 194 篇 KnowledgeNode 独立教程，以及 8 篇综合工程教程。

状态说明：
- **正文修订完成（首轮审查）**：本轮已对正文做实质修改；仍需本地构建、严格内容审计和独立技术终审，不能视为最终通过。
- **待逐篇审查**：尚未完成全文人工审查。
- 所有文章均须检查标题、术语首次解释、机制与因果、示例结果、失败边界、自测和来源；通过自动结构检查不能代替人工终审。

## 一对一知识点教程（194 篇）

| KnowledgeNode | 文章 | 状态 |
|---|---|---|
| `snowflake-architecture` | [Snowflake 平台分层与计算存储分离](../src/content/courses/snowflake/articles/snowflake-architecture.md) | 首轮审阅通过，保留原文 |
| `virtual-warehouse` | [虚拟仓库隔离、并发与成本控制](../src/content/courses/snowflake/articles/virtual-warehouse.md) | 首轮审阅通过，保留原文 |
| `snowflake-data-loading` | [批量与持续数据摄取](../src/content/courses/snowflake/articles/snowflake-data-loading.md) | 正文修订完成（首轮审查） |
| `change-capture-processing` | [Streams、Tasks 与 CDC 事务语义](../src/content/courses/snowflake/articles/change-capture-processing.md) | 正文修订完成（首轮审查） |
| `dynamic-tables` | [Dynamic Tables 与刷新新鲜度目标](../src/content/courses/snowflake/articles/dynamic-tables.md) | 首轮审阅通过，保留原文 |
| `snowflake-core-objects` | [Snowflake 核心对象与会话执行边界](../src/content/courses/snowflake/articles/snowflake-core-objects.md) | 首轮审阅通过，保留原文 |
| `semi-structured-data` | [VARIANT、对象路径与半结构化数据处理](../src/content/courses/snowflake/articles/semi-structured-data.md) | 标题整改完成（首轮审查） |
| `time-travel-cloning` | [Time Travel、零拷贝克隆与数据恢复窗口](../src/content/courses/snowflake/articles/time-travel-cloning.md) | 标题整改完成（首轮审查） |
| `snowpipe-file-ingestion` | [批量加载与 Snowpipe 文件摄取](../src/content/courses/snowflake/articles/snowpipe-file-ingestion.md) | 标题整改完成（首轮审查） |
| `snowpipe-streaming` | [Snowpipe Streaming 行级摄取与交付语义](../src/content/courses/snowflake/articles/snowpipe-streaming.md) | 正文修订完成（首轮审查） |
| `snowpark-udf-procedures` | [SQL、Snowpark、UDF 与存储过程职责边界](../src/content/courses/snowflake/articles/snowpark-udf-procedures.md) | 标题整改完成（首轮审查） |
| `snowflake-data-products` | [Marketplace、数据共享与应用交付](../src/content/courses/snowflake/articles/snowflake-data-products.md) | 标题整改完成（首轮审查） |
| `iceberg-open-table-format` | [Apache Iceberg 与开放 Lakehouse 架构](../src/content/courses/snowflake/articles/iceberg-open-table-format.md) | 正文修订完成（首轮审查） |
| `iceberg-schema-partition-evolution` | [Iceberg Schema/Partition Evolution 与安全迁移](../src/content/courses/snowflake/articles/iceberg-schema-partition-evolution.md) | 正文修订完成（首轮审查） |
| `iceberg-maintenance-concurrency` | [Iceberg 快照、Compaction 与并发写入运维](../src/content/courses/snowflake/articles/iceberg-maintenance-concurrency.md) | 标题整改完成（首轮审查） |
| `snowflake-git-cli-cicd` | [Snowflake Git 集成、CLI 与环境晋级](../src/content/courses/snowflake/articles/snowflake-git-cli-cicd.md) | 标题整改完成（首轮审查） |
| `snowflake-declarative-change-management` | [CREATE OR ALTER 与数据库变更管理](../src/content/courses/snowflake/articles/snowflake-declarative-change-management.md) | 正文修订完成（首轮审查） |
| `snowflake-pipeline-observability` | [管道可观测性：事件、日志、Trace 与告警](../src/content/courses/snowflake/articles/snowflake-pipeline-observability.md) | 首轮审阅通过，保留原文 |
| `cortex-llm-functions` | [Cortex LLM 函数、模型选择与成本治理](../src/content/courses/snowflake/articles/cortex-llm-functions.md) | 标题整改完成（首轮审查） |
| `cortex-search-rag` | [Cortex Search、混合检索与 RAG 质量](../src/content/courses/snowflake/articles/cortex-search-rag.md) | 正文修订完成（首轮审查） |
| `cortex-analyst-semantic-sql` | [Cortex Analyst、Semantic View 与 Text-to-SQL](../src/content/courses/snowflake/articles/cortex-analyst-semantic-sql.md) | 标题整改完成（首轮审查） |
| `cortex-agent-orchestration` | [Cortex Agents 的工具设计与任务编排](../src/content/courses/snowflake/articles/cortex-agent-orchestration.md) | 正文修订完成（首轮审查） |
| `cortex-agent-observability-mcp` | [Agent 运行证据、评测与 MCP 集成](../src/content/courses/snowflake/articles/cortex-agent-observability-mcp.md) | 正文修订完成（首轮审查） |
| `snowflake-model-finetuning` | [Snowflake ML 与模型微调的适用边界](../src/content/courses/snowflake/articles/snowflake-model-finetuning.md) | 标题整改完成（首轮审查） |
| `snowflake-coco-assisted-development` | [Snowflake CoCo 的 AI 辅助探索、编码与优化](../src/content/courses/snowflake/articles/snowflake-coco-assisted-development.md) | 正文修订完成（首轮审查） |
| `cortex-document-functions` | [Cortex 文档解析、分类与结构化抽取](../src/content/courses/snowflake/articles/cortex-document-functions.md) | 标题整改完成（首轮审查） |
| `semantic-metric-governance` | [业务语义与统一指标治理](../src/content/courses/snowflake/articles/semantic-metric-governance.md) | 标题整改完成（首轮审查） |
| `object-access-governance` | [对象权限、RBAC 与数据访问治理](../src/content/courses/snowflake/articles/object-access-governance.md) | 标题整改完成（首轮审查） |
| `warehouse-query-diagnostics` | [Warehouse、Query Profile 与成本根因诊断](../src/content/courses/snowflake/articles/warehouse-query-diagnostics.md) | 首轮审阅通过，保留原文 |
| `snowflake-stages-file-formats` | [Stage 与 File Format 基础](../src/content/courses/snowflake/articles/snowflake-stages-file-formats.md) | 标题整改完成（首轮审查） |
| `snowflake-micro-partitions` | [微分区与分区裁剪基础](../src/content/courses/snowflake/articles/snowflake-micro-partitions.md) | 标题整改完成（首轮审查） |
| `copy-into-file-format-validation` | [COPY INTO 文件匹配与加载校验](../src/content/courses/snowflake/articles/copy-into-file-format-validation.md) | 首轮审阅通过，保留原文 |
| `sql-transformations-basics` | [SQL 过滤、连接与聚合基础](../src/content/courses/snowflake/articles/sql-transformations-basics.md) | 标题整改完成（首轮审查） |
| `snowflake-query-history` | [查询历史与运行状态](../src/content/courses/snowflake/articles/snowflake-query-history.md) | 标题整改完成（首轮审查） |
| `snowflake-cli-deploy-basics` | [Snowflake CLI 连接与部署基础](../src/content/courses/snowflake/articles/snowflake-cli-deploy-basics.md) | 标题整改完成（首轮审查） |
| `iceberg-managed-external-basics` | [Snowflake-managed 与 external Iceberg 表](../src/content/courses/snowflake/articles/iceberg-managed-external-basics.md) | 标题整改完成（首轮审查） |
| `iceberg-metadata-refresh-basics` | [外部 Iceberg 表的元数据刷新](../src/content/courses/snowflake/articles/iceberg-metadata-refresh-basics.md) | 首轮审阅通过，保留原文 |
| `iceberg-schema-evolution-basics` | [Iceberg Schema 与分区演进基础](../src/content/courses/snowflake/articles/iceberg-schema-evolution-basics.md) | 标题整改完成（首轮审查） |
| `cortex-classify-summarize-basics` | [文本分类、摘要与信息抽取](../src/content/courses/snowflake/articles/cortex-classify-summarize-basics.md) | 标题整改完成（首轮审查） |
| `cortex-prompt-output-basics` | [Prompt 输入与输出格式基础](../src/content/courses/snowflake/articles/cortex-prompt-output-basics.md) | 标题整改完成（首轮审查） |
| `semantic-view-basics` | [Semantic View 基础组成](../src/content/courses/snowflake/articles/semantic-view-basics.md) | 标题整改完成（首轮审查） |
| `cortex-search-service-basics` | [Cortex Search 服务基础配置](../src/content/courses/snowflake/articles/cortex-search-service-basics.md) | 标题整改完成（首轮审查） |
| `cortex-agent-thread-basics` | [Agent 对话线程与上下文](../src/content/courses/snowflake/articles/cortex-agent-thread-basics.md) | 正文修订完成（首轮审查） |
| `cortex-agent-tool-types` | [Agent 中 Search 与 Analyst 的区别](../src/content/courses/snowflake/articles/cortex-agent-tool-types.md) | 标题整改完成（首轮审查） |
| `cortex-agent-result-checks` | [Agent 回答与来源核对基础](../src/content/courses/snowflake/articles/cortex-agent-result-checks.md) | 标题整改完成（首轮审查） |
| `coco-data-exploration-basics` | [CoCo 辅助数据探索基础](../src/content/courses/snowflake/articles/coco-data-exploration-basics.md) | 标题整改完成（首轮审查） |
| `coco-sql-review-basics` | [CoCo 生成 SQL 的审查](../src/content/courses/snowflake/articles/coco-sql-review-basics.md) | 标题整改完成（首轮审查） |
| `coco-workflow-basics` | [CoCo 辅助开发的基本工作流](../src/content/courses/snowflake/articles/coco-workflow-basics.md) | 标题整改完成（首轮审查） |
| `postgresql-basics-connection` | [PostgreSQL 基础架构、连接与 psql](../src/content/courses/snowflake/articles/postgresql-basics-connection.md) | 正文修订完成（首轮审查） |
| `postgresql-schemas-search-path` | [PostgreSQL Schema、对象命名与 search_path](../src/content/courses/snowflake/articles/postgresql-schemas-search-path.md) | 标题整改完成（首轮审查） |
| `postgresql-types-constraints` | [PostgreSQL 数据类型、时间与完整性约束](../src/content/courses/snowflake/articles/postgresql-types-constraints.md) | 标题整改完成（首轮审查） |
| `postgresql-roles-privileges` | [PostgreSQL Roles、权限与最小权限](../src/content/courses/snowflake/articles/postgresql-roles-privileges.md) | 标题整改完成（首轮审查） |
| `postgresql-crud-upsert` | [PostgreSQL CRUD、RETURNING 与 UPSERT](../src/content/courses/snowflake/articles/postgresql-crud-upsert.md) | 标题整改完成（首轮审查） |
| `postgresql-joins-aggregation` | [PostgreSQL JOIN、聚合与结果粒度](../src/content/courses/snowflake/articles/postgresql-joins-aggregation.md) | 标题整改完成（首轮审查） |
| `postgresql-arrays-jsonb` | [PostgreSQL Arrays、JSON 与 JSONB](../src/content/courses/snowflake/articles/postgresql-arrays-jsonb.md) | 标题整改完成（首轮审查） |
| `postgresql-window-ctes-plpgsql` | [PostgreSQL 窗口函数、CTE 与 PL/pgSQL](../src/content/courses/snowflake/articles/postgresql-window-ctes-plpgsql.md) | 标题整改完成（首轮审查） |
| `postgresql-transactions-mvcc` | [PostgreSQL 事务、MVCC 与隔离级别](../src/content/courses/snowflake/articles/postgresql-transactions-mvcc.md) | 正文修订完成（首轮审查） |
| `postgresql-locks-concurrency` | [PostgreSQL 锁、死锁与并发故障处理](../src/content/courses/snowflake/articles/postgresql-locks-concurrency.md) | 标题整改完成（首轮审查） |
| `postgresql-backup-restore-pitr` | [PostgreSQL 备份、恢复与 PITR](../src/content/courses/snowflake/articles/postgresql-backup-restore-pitr.md) | 标题整改完成（首轮审查） |
| `postgresql-wal-replication-ha` | [PostgreSQL WAL、流复制与高可用](../src/content/courses/snowflake/articles/postgresql-wal-replication-ha.md) | 正文修订完成（首轮审查） |
| `postgresql-connection-pooling` | [PostgreSQL 连接管理与 PgBouncer](../src/content/courses/snowflake/articles/postgresql-connection-pooling.md) | 正文修订完成（首轮审查） |
| `postgresql-vacuum-bloat` | [PostgreSQL VACUUM、Autovacuum 与膨胀](../src/content/courses/snowflake/articles/postgresql-vacuum-bloat.md) | 正文修订完成（首轮审查） |
| `postgresql-partitioning` | [PostgreSQL 分区表与生命周期管理](../src/content/courses/snowflake/articles/postgresql-partitioning.md) | 首轮审阅通过，保留原文 |
| `postgresql-catalogs-logging-monitoring` | [PostgreSQL 系统目录、日志与监控](../src/content/courses/snowflake/articles/postgresql-catalogs-logging-monitoring.md) | 首轮审阅通过，保留原文 |
| `postgresql-memory-parallelism` | [PostgreSQL 内存配置、I/O 与并行查询](../src/content/courses/snowflake/articles/postgresql-memory-parallelism.md) | 首轮审阅通过，保留原文 |
| `postgresql-explain-plans-statistics` | [PostgreSQL EXPLAIN、统计信息与计划诊断](../src/content/courses/snowflake/articles/postgresql-explain-plans-statistics.md) | 正文修订完成（首轮审查） |
| `postgresql-index-strategies` | [PostgreSQL 索引类型与设计策略](../src/content/courses/snowflake/articles/postgresql-index-strategies.md) | 正文修订完成（首轮审查） |
| `postgresql-query-patterns-extensions` | [PostgreSQL 查询模式、全文搜索与扩展](../src/content/courses/snowflake/articles/postgresql-query-patterns-extensions.md) | 正文修订完成（首轮审查） |
| `enterprise-data-zones` | [Raw、Conformed 与 Curated 数据分层](../src/content/courses/snowflake/articles/enterprise-data-zones.md) | 标题整改完成（首轮审查） |
| `dimensional-modeling` | [事实粒度、维度建模与连接基数](../src/content/courses/snowflake/articles/dimensional-modeling.md) | 标题整改完成（首轮审查） |
| `historical-data-strategy` | [长期业务历史、恢复窗口与回补](../src/content/courses/snowflake/articles/historical-data-strategy.md) | 正文修订完成（首轮审查） |
| `semantic-layer-design` | [Snowflake 语义层与统一业务指标](../src/content/courses/snowflake/articles/semantic-layer-design.md) | 首轮审阅通过，保留原文 |
| `data-governance-access-control` | [数据平台 RBAC、脱敏与行级治理](../src/content/courses/snowflake/articles/data-governance-access-control.md) | 标题整改完成（首轮审查） |
| `sql-release-engineering` | [SQL 定义版本控制与环境发布](../src/content/courses/snowflake/articles/sql-release-engineering.md) | 标题整改完成（首轮审查） |
| `incremental-pipeline-reliability` | [增量管道幂等、去重与迟到数据](../src/content/courses/snowflake/articles/incremental-pipeline-reliability.md) | 正文修订完成（首轮审查） |
| `data-quality-testing` | [分层数据质量门禁与批次对账](../src/content/courses/snowflake/articles/data-quality-testing.md) | 首轮审阅通过，保留原文 |
| `warehouse-cost-optimization` | [仓库成本诊断与运行约束](../src/content/courses/snowflake/articles/warehouse-cost-optimization.md) | 标题整改完成（首轮审查） |
| `data-observability-lineage` | [数据新鲜度、执行证据与血缘](../src/content/courses/snowflake/articles/data-observability-lineage.md) | 标题整改完成（首轮审查） |
| `iceberg-external-catalog-integration` | [Iceberg Catalog、外部引擎与权限边界](../src/content/courses/snowflake/articles/iceberg-external-catalog-integration.md) | 标题整改完成（首轮审查） |
| `iceberg-metadata-files-manifests` | [Iceberg Metadata、Manifest 与快照读取路径](../src/content/courses/snowflake/articles/iceberg-metadata-files-manifests.md) | 标题整改完成（首轮审查） |
| `iceberg-write-mode-conflict` | [Iceberg 写入并发、提交冲突与重试策略](../src/content/courses/snowflake/articles/iceberg-write-mode-conflict.md) | 首轮审阅通过，保留原文 |
| `iceberg-migration-validation` | [Iceberg 迁移验收、双读对账与回滚窗口](../src/content/courses/snowflake/articles/iceberg-migration-validation.md) | 正文修订完成（首轮审查） |
| `cortex-model-task-selection` | [Cortex 任务型函数与通用模型调用选型](../src/content/courses/snowflake/articles/cortex-model-task-selection.md) | 标题整改完成（首轮审查） |
| `cortex-sql-generation-guardrails` | [生成 SQL 的权限、成本与结果校验](../src/content/courses/snowflake/articles/cortex-sql-generation-guardrails.md) | 正文修订完成（首轮审查） |
| `cortex-embedding-model-evaluation` | [检索表示质量、召回评估与查询集设计](../src/content/courses/snowflake/articles/cortex-embedding-model-evaluation.md) | 标题整改完成（首轮审查） |
| `cortex-ml-feature-pipeline` | [Snowflake ML 特征构建、训练集时点与数据泄漏](../src/content/courses/snowflake/articles/cortex-ml-feature-pipeline.md) | 正文修订完成（首轮审查） |
| `cortex-search-index-refresh-security` | [Cortex Search 索引刷新、权限过滤与新鲜度](../src/content/courses/snowflake/articles/cortex-search-index-refresh-security.md) | 标题整改完成（首轮审查） |
| `cortex-analyst-test-suite` | [Cortex Analyst 金标准问题集与 Text-to-SQL 回归](../src/content/courses/snowflake/articles/cortex-analyst-test-suite.md) | 标题整改完成（首轮审查） |
| `semantic-view-relationship-join-path` | [Semantic View 关系路径、Join 基数与指标粒度](../src/content/courses/snowflake/articles/semantic-view-relationship-join-path.md) | 首轮审阅通过，保留原文 |
| `cortex-agent-planning-tool-selection` | [Agent 任务拆分、工具选择与停止条件](../src/content/courses/snowflake/articles/cortex-agent-planning-tool-selection.md) | 首轮审阅通过，保留原文 |
| `cortex-agent-state-context` | [Agent 状态、上下文压缩与可恢复执行](../src/content/courses/snowflake/articles/cortex-agent-state-context.md) | 标题整改完成（首轮审查） |
| `cortex-agent-permission-boundary` | [Agent 工具授权、用户身份与最小权限](../src/content/courses/snowflake/articles/cortex-agent-permission-boundary.md) | 正文修订完成（首轮审查） |
| `cortex-agent-evaluation` | [Agent 端到端任务评测、工具轨迹与回归](../src/content/courses/snowflake/articles/cortex-agent-evaluation.md) | 正文修订完成（首轮审查） |
| `cortex-agent-failure-recovery` | [Agent 工具失败、补偿、幂等与人工接管](../src/content/courses/snowflake/articles/cortex-agent-failure-recovery.md) | 首轮审阅通过，保留原文 |
| `coco-repo-context` | [CoCo 仓库上下文、对象依赖与变更范围](../src/content/courses/snowflake/articles/coco-repo-context.md) | 首轮审阅通过，保留原文 |
| `coco-sql-debug-optimization` | [CoCo SQL 排障、Query Profile 与性能假设验证](../src/content/courses/snowflake/articles/coco-sql-debug-optimization.md) | 首轮审阅通过，保留原文 |
| `coco-change-safety-review` | [CoCo 生成变更的差异审查、测试与安全门禁](../src/content/courses/snowflake/articles/coco-change-safety-review.md) | 首轮审阅通过，保留原文 |
| `coco-data-exploration` | [CoCo 辅助数据探索、采样偏差与结论边界](../src/content/courses/snowflake/articles/coco-data-exploration.md) | 标题整改完成（首轮审查） |
| `coco-workflow-governance` | [CoCo 工作流治理、版本记录与可审计交付](../src/content/courses/snowflake/articles/coco-workflow-governance.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-itd` | [ITD 端到端数据管道](../src/content/courses/snowflake/articles/snowflake-guide-itd.md) | 正文修订完成（首轮审查） |
| `snowflake-guide-notebooks` | [Snowflake Notebooks 与 Snowpark 工程化](../src/content/courses/snowflake/articles/snowflake-guide-notebooks.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-task-dag` | [Task DAG 与任务管理 API](../src/content/courses/snowflake/articles/snowflake-guide-task-dag.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-dynamic-tables` | [Dynamic Tables 与 Streams/Tasks 选型](../src/content/courses/snowflake/articles/snowflake-guide-dynamic-tables.md) | 正文修订完成（首轮审查） |
| `snowflake-guide-cicd` | [Snowflake CLI、Git 与 Notebook CI/CD](../src/content/courses/snowflake/articles/snowflake-guide-cicd.md) | 标题整改完成（首轮审查） |
| `snowflake-guide-dcm` | [DCM Projects 声明式变更管理](../src/content/courses/snowflake/articles/snowflake-guide-dcm.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-streamlit-runtime` | [Streamlit Warehouse Runtime 与 Container Runtime](../src/content/courses/snowflake/articles/snowflake-guide-streamlit-runtime.md) | 正文修订完成（首轮审查） |
| `snowflake-guide-interactive-bi` | [Interactive Warehouse 实时 BI 读写分离](../src/content/courses/snowflake/articles/snowflake-guide-interactive-bi.md) | 标题整改完成（首轮审查） |
| `snowflake-guide-performance-slo` | [以 SLO 与基线驱动性能工程](../src/content/courses/snowflake/articles/snowflake-guide-performance-slo.md) | 标题整改完成（首轮审查） |
| `snowflake-guide-query-diagnostics` | [Query Profile 与弹性计算取舍](../src/content/courses/snowflake/articles/snowflake-guide-query-diagnostics.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-finops` | [成本归因、预算护栏与 FinOps 闭环](../src/content/courses/snowflake/articles/snowflake-guide-finops.md) | 标题整改完成（首轮审查） |
| `snowflake-guide-security` | [网络边界、身份认证与外部数据通路](../src/content/courses/snowflake/articles/snowflake-guide-security.md) | 标题整改完成（首轮审查） |
| `snowflake-guide-least-privilege` | [最小权限角色与受控写入入口](../src/content/courses/snowflake/articles/snowflake-guide-least-privilege.md) | 正文修订完成（首轮审查） |
| `snowflake-guide-pipeline-auditor` | [Pipeline Auditor 与结构化健康检查](../src/content/courses/snowflake/articles/snowflake-guide-pipeline-auditor.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-operations` | [运行准备度、告警与持续改进](../src/content/courses/snowflake/articles/snowflake-guide-operations.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-reliability` | [数据契约、Schema 漂移与幂等恢复](../src/content/courses/snowflake/articles/snowflake-guide-reliability.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-disaster-recovery` | [跨区域恢复与业务连续性](../src/content/courses/snowflake/articles/snowflake-guide-disaster-recovery.md) | 正文修订完成（首轮审查） |
| `snowflake-guide-semantic-eval` | [Semantic View 与 Cortex Agent 评测晋级门禁](../src/content/courses/snowflake/articles/snowflake-guide-semantic-eval.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-native-app` | [Native App 安装、引用与消费者授权](../src/content/courses/snowflake/articles/snowflake-guide-native-app.md) | 首轮审阅通过，保留原文 |
| `snowflake-guide-coco` | [CoCo 辅助构建端到端数据与 AI 应用](../src/content/courses/snowflake/articles/snowflake-guide-coco.md) | 正文修订完成（首轮审查） |
| `sf-am-agent-architecture` | [资产管理多 Agent 架构与工具选型](../src/content/courses/snowflake/articles/sf-am-agent-architecture.md) | 正文修订完成（首轮审查） |
| `sf-am-semantic-lineage` | [资产管理语义视图、数据模型与血缘](../src/content/courses/snowflake/articles/sf-am-semantic-lineage.md) | 标题整改完成（首轮审查） |
| `sf-am-portfolio-analytics` | [持仓、估值、基准与组合表现](../src/content/courses/snowflake/articles/sf-am-portfolio-analytics.md) | 正文修订完成（首轮审查） |
| `sf-am-attribution-factors` | [绩效归因、因子暴露与市场状态](../src/content/courses/snowflake/articles/sf-am-attribution-factors.md) | 正文修订完成（首轮审查） |
| `sf-am-research-rag` | [研究 Copilot、Cortex Search 与投资备忘录](../src/content/courses/snowflake/articles/sf-am-research-rag.md) | 标题整改完成（首轮审查） |
| `sf-am-risk-compliance` | [风险、合规、ESG 与政策驱动检查](../src/content/courses/snowflake/articles/sf-am-risk-compliance.md) | 标题整改完成（首轮审查） |
| `sf-am-middle-office` | [中后台运营：NAV、结算与对账](../src/content/courses/snowflake/articles/sf-am-middle-office.md) | 标题整改完成（首轮审查） |
| `sf-am-portfolio-modelling` | [组合构建、优化、回测与压力测试](../src/content/courses/snowflake/articles/sf-am-portfolio-modelling.md) | 正文修订完成（首轮审查） |
| `sf-am-credit-private-markets` | [私募信贷、私募股权与信用风险分析](../src/content/courses/snowflake/articles/sf-am-credit-private-markets.md) | 正文修订完成（首轮审查） |
| `sf-am-agent-governance` | [Agent 评测、审计、权限与生产治理](../src/content/courses/snowflake/articles/sf-am-agent-governance.md) | 标题整改完成（首轮审查） |
| `snowflake-coco-semantic-patterns` | [Semantic View 高级建模与诊断](../src/content/courses/snowflake/articles/snowflake-coco-semantic-patterns.md) | 首轮审阅通过，保留原文 |
| `snowflake-coco-analyst-chat` | [Cortex Analyst 与数据问答应用](../src/content/courses/snowflake/articles/snowflake-coco-analyst-chat.md) | 标题整改完成（首轮审查） |
| `snowflake-coco-ontology-stack` | [Ontology-on-Snowflake 分层设计](../src/content/courses/snowflake/articles/snowflake-coco-ontology-stack.md) | 正文修订完成（首轮审查） |
| `snowflake-coco-dynamic-tables` | [Dynamic Tables 生产选型与诊断](../src/content/courses/snowflake/articles/snowflake-coco-dynamic-tables.md) | 标题整改完成（首轮审查） |
| `snowflake-coco-dbt-modeling` | [dbt 自动化建模与验证](../src/content/courses/snowflake/articles/snowflake-coco-dbt-modeling.md) | 正文修订完成（首轮审查） |
| `snowflake-coco-rbac` | [Snowflake RBAC 分层与最小权限](../src/content/courses/snowflake/articles/snowflake-coco-rbac.md) | 首轮审阅通过，保留原文 |
| `snowflake-coco-snowpipe-bcdr` | [Snowpipe 业务连续性与灾难恢复](../src/content/courses/snowflake/articles/snowflake-coco-snowpipe-bcdr.md) | 正文修订完成（首轮审查） |
| `snowflake-coco-openflow-private-link` | [OpenFlow on SPCS 的私网连接](../src/content/courses/snowflake/articles/snowflake-coco-openflow-private-link.md) | 正文修订完成（首轮审查） |
| `snowflake-coco-sap-bdc` | [SAP BDC Zero-Copy Connector 生命周期](../src/content/courses/snowflake/articles/snowflake-coco-sap-bdc.md) | 标题整改完成（首轮审查） |
| `snowflake-coco-model-availability` | [Cortex 模型可用性与 CoCo 技能执行边界](../src/content/courses/snowflake/articles/snowflake-coco-model-availability.md) | 标题整改完成（首轮审查） |
| `snowflake-editions-basics` | [Snowflake Edition 与功能可用性](../src/content/courses/snowflake/articles/snowflake-editions-basics.md) | 标题整改完成（首轮审查） |
| `snowflake-warehouse-configurations` | [仓库规模、扩缩容与自动暂停](../src/content/courses/snowflake/articles/snowflake-warehouse-configurations.md) | 标题整改完成（首轮审查） |
| `snowflake-table-types` | [Permanent、Temporary、Transient 与 Iceberg 表](../src/content/courses/snowflake/articles/snowflake-table-types.md) | 标题整改完成（首轮审查） |
| `snowflake-view-types` | [Standard、Secure 与 Materialized View](../src/content/courses/snowflake/articles/snowflake-view-types.md) | 标题整改完成（首轮审查） |
| `snowflake-session-context-parameters` | [Session、Context 与参数优先级](../src/content/courses/snowflake/articles/snowflake-session-context-parameters.md) | 正文修订完成（首轮审查） |
| `snowflake-application-ai-features` | [Snowpark、Notebooks、Streamlit、Cortex 与 ML](../src/content/courses/snowflake/articles/snowflake-application-ai-features.md) | 标题整改完成（首轮审查） |
| `snowflake-object-functions-procedures-pipes` | [UDF、Stored Procedure 与 Pipe 的用途](../src/content/courses/snowflake/articles/snowflake-object-functions-procedures-pipes.md) | 标题整改完成（首轮审查） |
| `snowflake-coco-development-assistance` | [CoCo 辅助开发的基本工作流](../src/content/courses/snowflake/articles/snowflake-coco-development-assistance.md) | 首轮审阅通过，保留原文 |
| `snowflake-authentication-methods` | [MFA、SSO、OAuth 与 Key-pair 认证](../src/content/courses/snowflake/articles/snowflake-authentication-methods.md) | 标题整改完成（首轮审查） |
| `snowflake-role-hierarchy-grants` | [系统角色、自定义角色与授权层级](../src/content/courses/snowflake/articles/snowflake-role-hierarchy-grants.md) | 首轮审阅通过，保留原文 |
| `snowflake-masking-tagging-policies` | [掩码策略、对象标签与数据分类](../src/content/courses/snowflake/articles/snowflake-masking-tagging-policies.md) | 首轮审阅通过，保留原文 |
| `snowflake-resource-monitoring-account-usage` | [Resource Monitor 与 ACCOUNT_USAGE](../src/content/courses/snowflake/articles/snowflake-resource-monitoring-account-usage.md) | 标题整改完成（首轮审查） |
| `snowflake-connectors-integrations` | [Snowflake 驱动、Connector 与 Integration](../src/content/courses/snowflake/articles/snowflake-connectors-integrations.md) | 标题整改完成（首轮审查） |
| `snowflake-data-unloading` | [COPY INTO 导出与数据卸载](../src/content/courses/snowflake/articles/snowflake-data-unloading.md) | 标题整改完成（首轮审查） |
| `snowflake-caching` | [Query Result、Metadata 与 Warehouse Cache](../src/content/courses/snowflake/articles/snowflake-caching.md) | 标题整改完成（首轮审查） |
| `snowflake-query-optimization-services` | [Clustering、Search Optimization、Query Acceleration 与 Materialized View](../src/content/courses/snowflake/articles/snowflake-query-optimization-services.md) | 标题整改完成（首轮审查） |
| `snowflake-data-sharing-reader-accounts` | [Provider、Consumer、Share 与 Reader Account](../src/content/courses/snowflake/articles/snowflake-data-sharing-reader-accounts.md) | 首轮审阅通过，保留原文 |
| `snowflake-marketplace-native-apps` | [Marketplace Listing、Clean Rooms 与 Native Apps](../src/content/courses/snowflake/articles/snowflake-marketplace-native-apps.md) | 标题整改完成（首轮审查） |
| `sf-demo-notebooks-workspace` | [Snowflake Notebooks 工作区与交互执行](../src/content/courses/snowflake/articles/sf-demo-notebooks-workspace.md) | 标题整改完成（首轮审查） |
| `sf-demo-sql-python-interop` | [SQL 与 Python 的协同分析](../src/content/courses/snowflake/articles/sf-demo-sql-python-interop.md) | 标题整改完成（首轮审查） |
| `sf-demo-snowpark-dataframe` | [Snowpark DataFrame 转换与优化](../src/content/courses/snowflake/articles/sf-demo-snowpark-dataframe.md) | 标题整改完成（首轮审查） |
| `sf-demo-data-pipeline` | [端到端数据工程管道](../src/content/courses/snowflake/articles/sf-demo-data-pipeline.md) | 标题整改完成（首轮审查） |
| `sf-demo-pipeline-observability` | [数据管道可观测性与告警](../src/content/courses/snowflake/articles/sf-demo-pipeline-observability.md) | 首轮审阅通过，保留原文 |
| `sf-demo-warehouse-utilization` | [Warehouse 利用率、并发与容量](../src/content/courses/snowflake/articles/sf-demo-warehouse-utilization.md) | 标题整改完成（首轮审查） |
| `sf-demo-query-profile` | [Query Profile 与 SQL 性能诊断](../src/content/courses/snowflake/articles/sf-demo-query-profile.md) | 标题整改完成（首轮审查） |
| `sf-demo-query-cost` | [Query Cost Monitoring 与费用归因](../src/content/courses/snowflake/articles/sf-demo-query-cost.md) | 标题整改完成（首轮审查） |
| `sf-demo-query-cache` | [查询缓存效果与性能验证](../src/content/courses/snowflake/articles/sf-demo-query-cache.md) | 标题整改完成（首轮审查） |
| `sf-demo-feature-store` | [Snowflake Feature Store 特征管理](../src/content/courses/snowflake/articles/sf-demo-feature-store.md) | 标题整改完成（首轮审查） |
| `sf-demo-model-registry` | [Snowflake Model Registry 与模型生命周期](../src/content/courses/snowflake/articles/sf-demo-model-registry.md) | 标题整改完成（首轮审查） |
| `sf-demo-cortex-functions` | [Cortex LLM 函数与任务选型](../src/content/courses/snowflake/articles/sf-demo-cortex-functions.md) | 正文修订完成（首轮审查） |
| `sf-demo-document-ai` | [文档解析与结构化抽取](../src/content/courses/snowflake/articles/sf-demo-document-ai.md) | 标题整改完成（首轮审查） |
| `sf-demo-cortex-search-rag` | [Cortex Search、检索与 RAG](../src/content/courses/snowflake/articles/sf-demo-cortex-search-rag.md) | 标题整改完成（首轮审查） |
| `sf-demo-semantic-analyst` | [Semantic Views 与 Cortex Analyst](../src/content/courses/snowflake/articles/sf-demo-semantic-analyst.md) | 标题整改完成（首轮审查） |
| `sf-demo-cortex-agents` | [Cortex Agents 工具编排与边界](../src/content/courses/snowflake/articles/sf-demo-cortex-agents.md) | 标题整改完成（首轮审查） |
| `sf-demo-agentic-analytics` | [Agentic Analytics 端到端分析](../src/content/courses/snowflake/articles/sf-demo-agentic-analytics.md) | 标题整改完成（首轮审查） |
| `sf-demo-streamlit-app` | [Streamlit in Snowflake 数据应用](../src/content/courses/snowflake/articles/sf-demo-streamlit-app.md) | 标题整改完成（首轮审查） |
| `sf-demo-data-sharing` | [数据共享与应用交付](../src/content/courses/snowflake/articles/sf-demo-data-sharing.md) | 标题整改完成（首轮审查） |
| `sf-demo-role-auditing` | [RBAC、MFA 审计与数据访问控制](../src/content/courses/snowflake/articles/sf-demo-role-auditing.md) | 标题整改完成（首轮审查） |
| `sf-demo-files-stages` | [Stage、文件与数据摄取边界](../src/content/courses/snowflake/articles/sf-demo-files-stages.md) | 标题整改完成（首轮审查） |
| `sf-demo-external-access` | [外部访问集成与端点安全](../src/content/courses/snowflake/articles/sf-demo-external-access.md) | 标题整改完成（首轮审查） |
| `sf-demo-udf-procedure` | [UDF、存储过程与语言运行时](../src/content/courses/snowflake/articles/sf-demo-udf-procedure.md) | 标题整改完成（首轮审查） |
| `sf-demo-git-workspaces` | [Snowflake Workspaces 与 Git 协作](../src/content/courses/snowflake/articles/sf-demo-git-workspaces.md) | 标题整改完成（首轮审查） |
| `sf-demo-cicd-release` | [Snowflake CLI、CI/CD 与发布门禁](../src/content/courses/snowflake/articles/sf-demo-cicd-release.md) | 标题整改完成（首轮审查） |
| `sf-demo-container-runtime` | [Snowflake Container Runtime 与依赖管理](../src/content/courses/snowflake/articles/sf-demo-container-runtime.md) | 首轮审阅通过，保留原文 |
| `sf-demo-schema-change` | [Schema Change Tracker 与兼容性](../src/content/courses/snowflake/articles/sf-demo-schema-change.md) | 标题整改完成（首轮审查） |
| `sf-demo-scheduled-query` | [定时查询、报告和告警调度](../src/content/courses/snowflake/articles/sf-demo-scheduled-query.md) | 正文修订完成（首轮审查） |
| `sf-demo-anomaly-detection` | [异常检测与 Cortex ML Functions](../src/content/courses/snowflake/articles/sf-demo-anomaly-detection.md) | 正文修订完成（首轮审查） |
| `sf-demo-eda-visualization` | [EDA、可视化与数据故事](../src/content/courses/snowflake/articles/sf-demo-eda-visualization.md) | 标题整改完成（首轮审查） |
| `snowflake-sql-foundations` | [SQL 基础语义、类型与对象边界](../src/content/courses/snowflake/articles/snowflake-sql-foundations.md) | 标题整改完成（首轮审查） |
| `snowflake-query-joins-aggregation` | [JOIN、聚合与结果粒度](../src/content/courses/snowflake/articles/snowflake-query-joins-aggregation.md) | 正文修订完成（首轮审查） |
| `snowflake-window-ctes` | [窗口函数、CTE 与分阶段 SQL](../src/content/courses/snowflake/articles/snowflake-window-ctes.md) | 标题整改完成（首轮审查） |
| `snowflake-dml-data-correctness` | [DML、MERGE 与数据质量保证](../src/content/courses/snowflake/articles/snowflake-dml-data-correctness.md) | 正文修订完成（首轮审查） |
| `snowflake-transactions-concurrency` | [事务边界与并发数据修改](../src/content/courses/snowflake/articles/snowflake-transactions-concurrency.md) | 正文修订完成（首轮审查） |
| `snowflake-query-profile-troubleshooting` | [Query Profile 与查询根因诊断](../src/content/courses/snowflake/articles/snowflake-query-profile-troubleshooting.md) | 正文修订完成（首轮审查） |
| `snowflake-layout-performance-patterns` | [表布局、微分区与性能优化选择](../src/content/courses/snowflake/articles/snowflake-layout-performance-patterns.md) | 首轮审阅通过，保留原文 |

## 综合工程教程（8 篇）

| 教程 ID | 文章 | 状态 |
|---|---|---|
| `integrated-enterprise-data-platform` | [从业务系统到分析平台：企业数据平台端到端架构](../src/content/courses/snowflake/integrated/integrated-enterprise-data-platform.md) | 正文修订完成（首轮审查） |
| `integrated-reliable-elt-pipeline` | [构建可靠的 ELT 数据管道：从文件接入到可验证的数据集](../src/content/courses/snowflake/integrated/integrated-reliable-elt-pipeline.md) | 正文修订完成（首轮审查） |
| `integrated-cdc-real-time-pipeline` | [构建 CDC 实时数据链路：PostgreSQL 到 Snowflake](../src/content/courses/snowflake/integrated/integrated-cdc-real-time-pipeline.md) | 正文修订完成（首轮审查） |
| `integrated-data-governance-security` | [企业数据治理与访问控制：从数据库权限到数据消费契约](../src/content/courses/snowflake/integrated/integrated-data-governance-security.md) | 正文修订完成（首轮审查） |
| `integrated-performance-finops` | [分析平台性能与 FinOps：从查询诊断到容量和成本治理](../src/content/courses/snowflake/integrated/integrated-performance-finops.md) | 正文修订完成（首轮审查） |
| `integrated-lakehouse-iceberg` | [Lakehouse 生产实践：围绕 Apache Iceberg 设计开放数据架构](../src/content/courses/snowflake/integrated/integrated-lakehouse-iceberg.md) | 正文修订完成（首轮审查） |
| `integrated-data-products-sharing` | [把数据做成产品：语义指标、共享、应用和消费契约](../src/content/courses/snowflake/integrated/integrated-data-products-sharing.md) | 正文修订完成（首轮审查） |
| `integrated-enterprise-ai-data-app` | [构建企业 AI 数据应用：RAG、Text-to-SQL 与 Agent 的组合架构](../src/content/courses/snowflake/integrated/integrated-enterprise-ai-data-app.md) | 正文修订完成（首轮审查） |

## 本轮已修订范围

本轮实质修订了 16 篇节点教程，另调整了 10 篇文章的通用章节标题；有 6 篇完成首轮审读且无需改写；8 篇综合教程完成首轮改写：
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

- `snowflake-guide-itd.md`：解释 Stream 处理位置与事务提交的关系。
- `snowflake-coco-dynamic-tables.md`：用直白中文解释 Dynamic Tables 不需要手工维护每层转换的处理进度。
- `cortex-agent-thread-basics.md`：解释 Thread、Message、Turn、Run、Trace 和 Span 分别记录什么。
- `cortex-agent-evaluation.md`：解释 Ground Truth、Judge、TSA/TEA 和 Reference-free 评测。
- `cortex-agent-permission-boundary.md`：解释 Role、Secondary Roles 和 Search Owner’s Rights 的权限边界。
- `integrated-cdc-real-time-pipeline.md`：区分 PostgreSQL LSN、Connector offset 和 Snowflake Channel offset token。
- `integrated-enterprise-data-platform.md`：解释 CDC、WAL、读取位置和 Raw/Standardized/Curated 各层的职责。
- `integrated-reliable-elt-pipeline.md`：解释 ELT、Stage、File Format、COPY INTO、Snowpipe 和 Streams/Tasks。
- `integrated-data-governance-security.md`：解释数据消费契约、列脱敏和行级访问控制。
- `integrated-performance-finops.md`：解释 FinOps、Query Profile、微分区、spill 和 credits。
- `integrated-lakehouse-iceberg.md`：解释 Iceberg、Catalog、Snapshot 和孤儿文件清理。
- `integrated-data-products-sharing.md`：解释数据产品、Semantic View、SLI/SLO 和跨账户共享。
- `integrated-enterprise-ai-data-app.md`：解释 Text-to-SQL、RAG、Semantic View、Cortex 工具和 Trace。

**进度口径：** 目前 194 篇节点教程中，16 篇已实质修订，10 篇已调整章节标题，6 篇完成首轮审读且无需为表达而改写，另有 162 篇待全文审查；8 篇综合教程已完成首轮改写但仍待终审。未读过的文章仍标记待审，不能以关键词扫描或结构审计代替人工阅读。
