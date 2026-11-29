# 学习文章质量整改计划

## 目标

让课程文章成为给工程师阅读的教材，而不是把产品术语、操作名词和生成模板拼在一起的说明。目标读者懂编程、SQL、数据库和常见软件工程概念，但不预先了解 Snowflake、Cortex、CoCo、Iceberg 或 PostgreSQL 的具体机制。

本次范围：Snowflake 课程的 194 篇 KnowledgeNode 独立教程，以及 8 篇跨知识点综合工程教程。课程 README 和索引元数据另行检查，不计入文章篇数。

## 执行顺序

### 1. 先解决文章寻址

- 每篇知识点教程使用稳定的 KnowledgeNode ID 作为 URL 参数：`#/study?track=snowflake&node=<knowledge-node-id>`。
- 从目录切换知识点时同步更新 URL；刷新、复制链接或在新标签页打开时恢复同一篇文章。
- 文章页提供复制链接入口。
- 综合教程如从目录中打开，也应有独立的 `tutorial=<integrated-id>` 地址；它们不计入 194 篇节点教程的阅读进度。

验收：至少覆盖首篇、任意中间节点、最后一篇、刷新、浏览器前进/后退和复制链接。

### 2. 对全部文章做逐篇审查

每篇文章完整阅读，不只扫描关键词。按以下方面记录问题：

- 标题和小节标题是否准确表达知识点，有没有把内部推理草稿、故障现象或模糊判断写成标题。
- 开头是否直接交代工程问题，是否出现与主题无关的“AI 故事”或抽象场景。
- 第一次出现的产品术语、缩写和内部机制是否解释清楚；是否把英文词直接夹进中文句子却不说明它在这里具体代表什么。
- 正文是否讲清机制、因果、输入、处理过程和结果，还是只罗列功能、结论与注意事项。
- SQL、代码、配置和示例数据是否能互相对应；结果是否解释了为什么会这样。
- 是否给出适用条件、反例、故障边界、验证方法和恢复办法。
- 自测是否真的要求读者推理，而非把小节标题改成问句。
- 来源是否支持对应事实，版本、预览状态、权限和区域限制是否准确。
- 是否存在重复段落、套话、无用清单和同一模板在不同主题之间复制。

问题分级：
- **P0 阅读阻断**：句子不通、人造标题、术语不解释、关键机制表述含糊或误导。
- **P1 内容缺口**：缺少关键机制、例子不完整、边界或验证方法不足、来源不支持主张。
- **P2 编辑问题**：空话、重复、无用段落、章节顺序不自然或列表堆砌。

### 3. 按知识主题重写，不做机械“人性化”

- 先看 KnowledgeNode 的 required、相邻教程和官方资料，确定这一篇要教会什么。
- 以一个真实、具体、能解释该机制的问题开篇；教学示例必须标明是示例，不冒充客户经历。
- 专有名词第一次出现时，先用自然中文解释它在系统中做什么，再给英文名和缩写。例如先说“记录上次处理到哪里的标记”，再引出 Stream offset。
- 代码/SQL 之后写清输入、结果和原因。对失败案例说明错误做法会产生什么后果。
- “读取位置”“消费变更”“事务提交”等概念用实际动作解释，不能把“offset 前移”“DML 消费”等词当成完整中文解释。
- 标题写知识点或读者真正会问的问题，不写作者的临时判断、空洞悬念或机器生成式事故标题。
- 保留准确的技术名词、限定条件和必要列表；不为追求口语而牺牲技术准确度。

### 4. 复核技术事实

- Snowflake 行为以当前官方文档为准；PostgreSQL 内容以 PostgreSQL 官方文档为准；第三方示例只作为教学参考。
- 对预览功能、账户行为变更包、版本、Edition、区域、权限和默认值单独核验。
- 不确定的地方标成待核实，不猜 API、SQL 语义、性能数字或产品能力。
- 文章示例需要检查 SQL 语法、表结构、字段名、数据结果和事务边界。

### 5. 将标准固化到写作流程

- 更新 `AGENTS.md`、`skills/author-course-lesson/SKILL.md`、`skills/snowflake-curriculum/SKILL.md`。
- 写作与审校必须同时通过内容审查和中文表达审查；标题、字数、章节数量或关键词扫描不能代表质量通过。
- 在文章审计中增加可自动验证的结构/链接检查，但不能把语言质量交给机械禁词表。

### 6. 交付和验收

每篇文章的状态必须可追踪：`未审`、`待核实`、`待重写`、`已修订`、`复核通过`。不能因为批量格式检查通过就标记为通过。

完成标准：
- 194 篇节点教程逐篇审查并留有结果；8 篇综合教程单独审查。
- P0/P1 问题均有修订或明确的待核实说明；没有把未完成的文章写成已完成。
- 每篇文章可以从 URL 直接打开；刷新与浏览器导航不丢失当前文章。
- 构建、测试和严格内容审计实际执行并记录结果。未执行的检查明确标注。

## 当前实施状态（2026-11-29）

### 已完成的代码和规则改动

- 知识点教程 URL 使用稳定的 KnowledgeNode ID：`#/study?track=snowflake&node=<knowledge-node-id>`。目录切换、页面刷新和浏览器前进/后退会同步当前知识点；文章页提供“复制文章链接”。
- 8 篇综合工程教程使用 `tutorial=<integrated-id>` 独立定位，并可复制单篇教程链接。
- URL 参数同时保留课程 `track`；切换知识点时会清除当前综合教程参数，避免两个内容视图冲突。
- 已在 `AGENTS.md`、`skills/author-course-lesson/SKILL.md`、`skills/snowflake-curriculum/SKILL.md` 和 `skills/unslop/SKILL.md` 增加“懂计算机基础、但不了解当前领域”的读者标准，要求先解释术语、再使用缩写，写清执行者、动作、状态变化和结果。
- 建立逐篇审查台账：`docs/learning-content-review-ledger.md`，共登记 194 篇节点教程和 8 篇综合教程。

### 已实质修订的 12 篇节点教程及 1 篇综合教程

- `snowflake-guide-streamlit-runtime.md`：删除推测性事故标题，解释多用户实例、Session State、共享缓存和权限边界。
- `incremental-pipeline-reliability.md`：用书签解释 Stream 读取位置，区分 SELECT 查看与 DML 成功提交后的消费。
- `change-capture-processing.md`：重写 offset、读取、消费和事务提交的解释。
- `snowflake-guide-dynamic-tables.md`：解释 Stream 与 Task 各自负责什么。
- `historical-data-strategy.md`：解释 Stream 历史保留窗口和 stale 的后果。
- `sf-demo-scheduled-query.md`：解释 Task 失败回滚与 Stream 读取位置的关系。
- `cortex-agent-orchestration.md`：重写工具选择、权限、Thread/Run 和外部副作用的说明。
- `snowpipe-streaming.md`：按当前官方文档区分 Elastic Channel 与 Named Channel，补充 offset token 恢复和行级错误的边界。
- `cortex-search-rag.md`：解释 RAG、Chunk、向量/关键词/混合检索、TARGET_LAG 和两阶段评测。
- `iceberg-open-table-format.md`：解释 Snapshot、Manifest、Catalog 与对象存储各自的作用。
- `snowflake-guide-itd.md`：解释 Stream 保存的处理位置以及 DML 成功提交后的变化。
- `snowflake-coco-dynamic-tables.md`：用自然中文说明 Dynamic Tables 自动维护多层 SQL 转换的刷新进度。

另修订综合工程教程 `integrated-cdc-real-time-pipeline.md`，分别解释 PostgreSQL LSN、CDC Connector 读取位置和 Snowflake Channel offset token。

这些文章状态均为“已修订，待最终复核”，不是已通过最终验收。

### 仍未完成的工作

- 台账中其余 182 篇节点教程和 7 篇综合教程仍标记为“待逐篇审查”。不能将抽样检查、搜索结果或格式审计说成完整人工审查。
- 尚未在本地运行 build、test 和严格全量内容审计；当前连接环境没有可用的仓库工作副本。部署检查也尚未对这批修改给出通过结果。
- 每篇文章最终通过前，仍需依据当前官方来源核对产品行为、版本和限制，检查 SQL/代码/示例结果，并做一次独立中文表达终审。
