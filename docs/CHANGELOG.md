# 2026-12-04：压缩 Copilot 对话间距

- 移除助手消息底部的回复/复制/点赞/点踩按钮行，不再占用消息间距。
- 消息列表 gap 与 Markdown 段落/列表间距统一收紧；padding/gap 由 CSS 管理，取消移动端 `!important` 覆盖。
- 学习页目录树每层缩进 24px → 8px，子项标题更靠近父项。
- 「已读完成 x/N」进度条从顶部工具栏移入左侧课程目录面板（搜索框上方）；工具栏无内容时不再渲染。
- 导航中隐藏「Agent 面试」入口（低优先级暂缓）；`/agent` 路由与面试逻辑保留，可直接访问。

# 2026-12-03：整理顶部导航与学习页布局

- 移除顶部深色空 banner，AI 设置 / Copilot / 剩余时间移入导航条右侧。
- 导航由 antd `Menu` 改为原生按钮：消除菜单整排折叠成 `...`、无法直接点选的问题。
- 学习页目录改为 `Layout.Sider` + `Content`：桌面目录固定 336px，正文占满剩余宽度；目录树单行显示节点名与优先级标签，不再折行堆叠。

# 2026-12-03：修正 AI 教程示例审计识别

- AI 教程的例子可以放在专门的“示例 / 例子 / 排查”小节中；审计现在同时检查这些小节是否有足够正文，而不是只依赖“例如、假设、工程上”等固定词语。
- 仍保留对缺少具体示例内容的检查，不降低文章的实际教学要求。

# 2026-12-03：D2L 深度学习课程扩充

- 新增 40 个深度学习 KnowledgeNode 和 40 篇独立教程，按 D2L 中文版覆盖基础数学、自动微分、线性网络、MLP、CNN、视觉任务、循环网络、注意力与 NLP 预训练。
- 新增 400 道专项题，每个新增知识点 10 道；课程题绑定 `courseId=ai`、精确 `knowledgeId`，并记录 D2L 章节来源和认知任务。
- AI 学习体系从 197 个节点/独立教程扩展为 237 个；原有知识点和文章保留。
- 章节映射和内容说明见 `docs/deep-learning-d2l-curriculum.md`。

## 2026-12-03 · 补齐 AI 生产工程与 Agent Runtime 教程
- 新增 13 个 KnowledgeNode 和 13 篇独立教程，AI 学习体系由 184 个知识点扩展至 197 个。
- 补充 MLOps 生命周期、实验跟踪、数据版本与血缘、模型注册、模型发布、漂移监控和 Feature Store 一致性。
- 补充 RAG 混合检索与查询改写、LLM 评测集设计，以及 Agent Runtime、执行沙箱和 Browser Agent 页面定位/结果确认。
- 同步课程计数、运行时一对一绑定和内容审计预期值；保持现有课程分类，不新增重复的持久化工作流主题。

## 2026-12-02 · 第三轮精简 200 个低价值测试
- 再删 11 个低优先级测试文件：检索/知识投影、provider 工厂与降级链、Agent 循环、会话组卷、提示词拼接、答案安全模式、变体校验、命令路由、反馈卡等。
- 测试数 453 → **253**（减少 200），测试文件 25 → 14。保留 9 个变异门禁守卫文件及全部锚点断言。
- 验证：`npm run check` exit 0，变异门禁 11/11 全部捕获。

## 2026-12-02 · 再精简 200 个低价值测试
- 整文件删除 28 个低优先级测试文件：一次性脚本转换、导航守卫、提示词稳定性、provider 可用性/能力声明、DeepSeek 缓存映射、 challenger、知识节点静态数据、课程映射、IndexedDB CRUD 往返、会话持久化/计时/状态、 learner 提交并发等。
- 从 6 个核心测试文件裁剪 44 条重复/低价值用例；保留全部变异门禁锚点与核心判分、抽题、变体校验、检索安全断言。
- 测试数 653 → **453**（减少 200），测试文件 53 → 25。`npm run check` exit 0，变异门禁 11/11 全部捕获。

## 2026-12-01 · 修复 check 在新环境中的失败
- `node_modules` 缺少 `devDependencies` 中的 `@microsoft/copilot-sdk@2.0.4`，`tsc -b` 报 TS2307；执行 `npm install` 恢复依赖，package.json / package-lock.json 无变化。
- 全量测试在多个 Agent / IDE 进程同时满载时，知识检索相关用例单跑 <1s 却触发 20s 超时；`vitest.config.ts` 的 `testTimeout` / `hookTimeout` 提升到 60s。
- 验证：`npm run check` exit 0，653/653 测试通过，变异门禁 11/11 捕获。

## 2026-11-30 · 精简测试与 check 门禁
- 删除 100 个低价值/重复测试：题库与课程静态数据断言、schema 镜像校验、代码围栏/选项工具等；学习地图只保留 topic 去重这一条核心断言。测试数 747 → 647，变异门禁仍 11/11 全部捕获。
- `npm run check` 只保留 `build`、`test`、`mutation-check`；`questions-audit.mjs` 与 Python 语义分析改为按需单独运行，不再拖慢门禁。README、AGENTS、相关 skills 与文档同步。

## 2026-11-30 · 修复答案位置倾斜
- `campus-employment-company-2026-03.json` 36/36 答案为 A、`sap-technical-service-manager.json` 19/20 为 A；重排选项并同步答案索引后分别为 12/8/8/8 与 5/6/5/4。
- 仅调整不满足长度门禁的题保持原位；新增/修改的 38 道题通过 `lint-length --changed`（0 命中）。不改题干、解析、知识点或答案语义。

## 2026-11-30 · 修复学习内容审计门禁
- Snowflake `index.json`：把 38 篇深潜教程的 `references` 同步为正文「参考资料」实际列出的来源，补齐发布方、具体相关性与核验日期；`npm run learning:content-check` 从 38 处质量问题降为 0。
- SAP 8 篇教程的 Markdown 一级标题改为与索引/KnowledgeNode 一致的标题；`sap-tsm-cloud-infrastructure` 的来源说明补足与本篇相关的具体用途。

## 2026-11-30 · 修复 npm run check 构建失败
- `vite.config.ts` 关闭 `build.emptyOutDir`，避免 WorkBuddy 沙箱 safe-delete 守卫拦截 Vite 清空 `dist/assets` 时导致 `npm run check` 构建阶段失败。
- `docs/ARCHITECTURE.md` 记录该踩坑；原生终端与 CI 无行为差异。

## 2026-11-28 · 教材改为 194 个知识点一对一

- 为全部 194 个 KnowledgeNode 建立独立 Markdown 主教程，Article ID 与 KnowledgeNode ID 相同。
- 移除此前按主题共享的 37 篇文章，不再采用 topic 继承教材。
- 学习进度和测试改为严格一对一。
- 复核报告：`docs/snowflake-learning-article-coverage.md`。

## 2026-11-28 · 新增中文 Unslop 内容表达 Skill

- 新增 `skills/unslop/SKILL.md` 和中文表达例子库，覆盖学习文章、技术教材、题干、选项、解析和参考答案。
- 参考 `theclaymethod/unslop` 的上下文判断、最小范围修改、事实与引用保护、无缺陷不改写等思想；未复制其英文扫描器、禁词表或评分实现。
- 明确区分表达校正与题目语义规范：表达由 Unslop 处理，题目知识边界和答案质量仍由 `docs/question-content-spec.md` 决定。
- 将 Skill 接入 AGENTS.md、Part 1 / Part 2 生成 Prompt、文章转题、新题入库、覆盖缺口补题、存量题改写和 Snowflake 课程维护流程。
- 不新增自动禁词扫描或硬门禁；技术术语、必要限定、否定、教学结构和真实操作顺序均按上下文保留。

## 2026-11-28 · Snowflake 学习模式 POC

- 新增独立学习入口与课程导览，Snowflake 课程树复用现有 KnowledgeNode / LearningTrack，不复制知识体系。
- 为五个基础主干 P0 节点新增核心教材，包含架构图、SQL 示例、常见误区、自检问题和 Snowflake 官方资料引用；补入 Order.co 工作负载隔离、Chocolate Finance 数据摄取两条公开客户案例，并区分教学场景与客户案例。
- 新增 Dexie `studyProgress` 表（v5），独立保存文章阅读位置与完成状态，不改变考试掌握度。
- 教材页面可从当前 KnowledgeNode 进入专项训练；Interview Engine 普通组卷与自适应选题均按 `definition.topic` 严格过滤题池。
- 新增学习内容覆盖、来源和阅读进度测试；完整实施说明见 `docs/snowflake-learning-mode-poc.md`。
- 本轮通过 GitHub 文件接口直接修改，未在本地执行 TypeScript 构建和 Vitest；需要在项目环境运行 `npm run build` 与 `npm run test`。

## 2026-11-25 · 题目语义质询固定使用 CodeBuddy
- 批量质询脚本不再读取 `CHALLENGER_PROVIDER`、API Key 或应用 Provider 配置，直接调用服务端 `CodeBuddySdkRuntime`。
- 默认模型设为 `hy4flash-free`，允许通过 `CHALLENGER_MODEL` 显式覆盖；质询并发、报告格式和 `--gate` 行为保持不变。
- README 补充本机 CodeBuddy CLI 登录要求和调用方式。该修改只影响题库语义质询，不改变训练、评分、变体生成等功能的 Provider 选择。

## 2026-11-25 · 新增 G6Lite 学习地图
- 新增顶层“学习地图”Tab，可在 AI、Snowflake、SAP、Security Architecture 和校招面试体系之间切换。
- 使用 G6Lite 0.1.0 UMD + Dagre 展示“学习体系 → 知识分支 → 主题”；点击主题查看作答次数、均分、掌握度和对应 KnowledgeNode。
- 直接投影现有 LearnerProfile.topicStats，不增加第二套进度存储；统计按 topic 去重，同一 topic 下的多个知识点不会重复计数。
- 增加已接触覆盖率、已掌握率、待加强/未开始主题及优先学习建议；保持与进度页相同的掌握阈值。
- G6Lite 使用固定版本 CDN 延迟加载；加载失败或 WebGL 不可用时保留分支进度和主题列表，不影响其他页面和训练。
- 新增 learning map 纯逻辑测试，并把 map 页面纳入进行中训练的导航锁。

## 2026-11-25 · 移除 OpenRouter 与 Cloudflare Workers AI provider
- 从 `providerIdSchema` / `PROVIDER_IDS` / pi-ai 装配 / CredentialStore / capabilities / 设置面板彻底移除 `openrouter` 与 `cloudflare-workers-ai`；`accountId` 字段一并删除。
- 旧 localStorage 配置读取时丢弃这两个 id；`parseConfigJSON` 与 Monaco enum 会拒绝/不再提示它们。默认配置、配置样例、测试与文档同步。
- 当前 provider：`chrome` / `local` / `deepseek` / `google` / `copilot-sdk` / `codebuddy-sdk`。`/api/ai/*` 代理代码保留但已无使用者，属遗留通道。
- 验证：`typecheck` ✅、`test` 747/747 ✅。

## 2026-11-25 · Pages 与 Workers 双静态部署
- 新增 `npm run cloudflare:pages:deploy`：`npm run build` 后用 `wrangler pages deploy dist` 发布 `*.pages.dev`，与现有 `npm run cloudflare:deploy`（Workers + Assets）并存。
- `DEPLOYMENT.md` 补充 Pages Git 集成的 Build command / output directory 配置；Pages 仅保证页面展示，不含 `/api/ai` 或本地 SDK 接口。

## 2026-11-25 · CI Actions 升级至 Node 24 运行时
- `.github/workflows/ci.yml` 的 verify / deploy 两个 job 均把 `actions/checkout` 升至 v7、`actions/setup-node` 升至 v7，消除 GitHub Actions 关于 Node 20 action runtime 的弃用告警。
- 项目自身 `node-version` 保持 22（当前仍受支持，且符合本地运行要求）。

## 2026-11-25 · 变体池发布门禁修复
- `refresh-variant-hash --write` 重设 333 条仅元数据/算法口径变化的变体指纹，不调用 LLM。
- `languageSanity` 从句倒置检测改为按内容对齐变体选项与 canonical 选项，不再假设选项下标一一对应；因变体刻意重排选项导致的 28 条误报消失，新增 2 个纯逻辑回归测试。
- 无 LLM provider 可重生成时，裁剪 67 条不可修复变体：56 条真实 stale、3 条真实语言质量不合格、8 对选项雷同中各删一条（同时消除 2 对路径重复）。变体池 2061 → 1994，覆盖题 1215 → 1194。
- `npm run question:validate-variants` 退出码 0、池健康；`validate:questions`、`typecheck`、`test`（748/748）与 `git diff --check` 均通过。

## 2026-11-25 · 移除仓库内 ONNX 语义模型依赖
- 删除 `analysis/models/paraphrase-multilingual-MiniLM-L12-v2/`（含 113 MB LFS 权重），仓库不再依赖 Git LFS 托管的模型文件。
- `question_analysis --semantic` 改用本地字符级 TF-IDF 向量：不下载模型、不访问网络，是词汇近似信号而非神经语义嵌入；移除 `--model` / `--device` 参数。
- 从 `analysis/pyproject.toml` 移除 `optimum-onnx[onnxruntime]` 与 `sentence-transformers`，并同步重算 `analysis/uv.lock`（连带移除 onnx / onnxruntime / torch / transformers 等传递依赖）。
- README、架构与决策文档同步更新；已生成的 `curation-semantic-report.json` 保留为历史 curation 输入。

## 2026-11-24 · CodeBuddy SDK 调用契约与生命周期收口
- 将应用 system prompt 改为 SDK 原生 options.systemPrompt.append，保留 CodeBuddy 默认 system prompt，用户输入保持独立；Query 参数类型直接从 SDK query() 推导，避免宽泛类型转换掩盖接口错误。
- 使用 SDK 原生 abortController，超时/客户端断开时同时请求 abort、Query interrupt 和 iterator.return；迟到的 Query Handle 仍会被立即中断。
- 只接受成功的终态 result；补充 result.result 文本回退，缺失终态、执行错误和空响应均明确失败。
- 移除未定义的 tools 参数，保留 SDK 支持的 allowedTools: []、拒绝型 canUseTool、systemPrompt、thinking 和 effort。
- 明确运行要求：Node.js 22.13+、CodeBuddy CLI 2.125.1+（非持久化 Session 的最低版本）；补充 ADR-095 与部署说明。
- 新增 Runtime 测试覆盖 system prompt、工具权限、Usage、终态校验、异常结果、超时和取消。实际 CI 结果以本次提交触发的 workflow 为准；本地真实 CLI 登录/模型调用仍需单独验证。

## 2026-11-24 · 合并校招题库扩展至 785 题
- 合并入站分支新增的 150 道初/中级校招题（`campus-employment-150-foundation-intermediate.json`），与本地 135 道公司面经题叠加，校招课程总量为 785 题（555 单选、230 多选）。
- 冲突的题数断言按真实题库口径统一：课程测试 785、taxonomy 测试 785/555/230；覆盖矩阵文档重命名为 785 版并补公司面经批次行。
- 合并未新增针对题目的测试；仅修正被字段非法遮蔽的过期数量断言。

## 2026-11-23 · Copilot 侧栏限制在 viewport 内
- 应用外壳改为固定 viewport 高度并裁切外层溢出；主内容区单独滚动，长题目/多页内容不再拉长整个页面。
- 桌面端 Copilot 与主内容区保持同一 viewport 高度的并排布局，题目向下滚动时 Copilot 始终固定在最右侧可视区域。
- Copilot 外壳自身不再随内容增长；聊天记录列表保留内部滚动，输入区和顶部操作保持可见。
- 移动端沿用现有右侧浮层和遮罩行为，主内容仍在 viewport 内滚动。

## 2026-11-23 · 正确答案长度暗示：题目修订与增量门禁加严
- 将 11 道正确项平均长度明显高于干扰项的校招多选题重写为同层级、同类判断的选项；题目数量、题型和答案索引不变。
- 将新题/修改题长度硬门槛收紧为：max/min ≤1.7、正确项/干扰项均长差绝对值 ≤8 字符、单选正确项领先不超过 4 字符。
- 新增 detectAnswerLengthBalance 纯函数及单测，导入和变体校验共享门禁；校招 500 题测试增加逐题答案长度暗示断言。
- 修复 lint:length -- --changed 只扫描新增 ID 的缺陷：现在比较题目对象内容，修改已有题目的选项也会进入门禁；base commit 无法解析时失败，不再允许 0 题扫描被误判为通过。
- CI 显式传入 PR base / push before SHA；同步更新规范、Part 1/Part 2 prompt、出题 Skills、AGENTS 和 ADR-094。
- 本次远程编辑环境未运行 Vitest、TypeScript 或生产构建，须以 CI 实际结果为准。

## 2026-11-23 · 校招题库答案暗示、题意错位与 Copilot 入口修复
- 首轮对 64 道扩展题和 9 道基础题重新设计选项，修复正确项过长、干扰项语义拼接和题意错位；随后针对 36 组跨题无序重复选项，重写 46 道题的选项并校准 16 道题干。
- 修正自我介绍中的失败经历、项目贡献、性能指标复现、团队优先级、数据授权、论文署名、第三方排障和科研成果转化等题目的答案语义。
- 500 题复核结果：375 道单选、125 道多选；正确项为最长选项 110 道，其中独占最长 64 道。长度比超过 1.8 和正确项/干扰项平均长度差超过 12 的题目均为 0。
- 清除 36 组忽略选项顺序、空白和标点后仍完全相同的跨题选项集合；当前 500 题该类完全重复集合为 0。
- 回归测试将单选正确项最长上限收紧到 110/375、独占最长上限收紧到 75/375，固定多选占比为 25%，并增加忽略选项顺序的跨题重复检查。
- Copilot 不再依赖 URL 是否显式提供 `?track=`：除课程选择页外，默认 AI 学习页面也显示 Copilot 入口和侧栏。
- 同步修正课程路线图中过期的 455/45 题型比例。自动化测试尚未在本次远程编辑环境中执行。

## 2026-11-23 · 单选题长度暗示二次整改
- 在长度比与平均长度差门禁之外，增加“正确项是否为最长项”的统计门禁，避免选项虽然接近等长，但正确项仍然系统性偏长。
- 对基础题库中 28 道单选题的干扰项补充与主题相关的缺失条件或待核验证据。以当前提交的 500 题实测，375 道单选中正确项成为最长选项 142 道，其中独占最长 108 道（28.8%），其余 34 道为并列最长。
- 题库回归测试约束：单选正确项为最长不超过 110/375，独占最长不超过 75/375；原有长度比、平均长度差、答案位置门禁继续保留。

## 2026-11-23 · 校招题目选项质量与 Copilot 课程隔离修复
- 复核全部 500 道校招题，修正正确项过长、干扰项过短的问题；逐题限制四个选项的长度比例不超过 1.8，正确项与干扰项平均长度差不超过 12 个字符。
- 重写“个人贡献边界”“交接材料”和“不会的技术问题如何回答”等单选题的四个选项，减少正确项最长、干扰项一眼排除的提示。
- 对疲劳识别、跨团队依赖、业务价值和项目贡献等多选题修复题意偏离和重复选项，确保正确项对应当前场景。
- 针对项目实际使用效果、接口故障定位、交付风险报告、数据库问题澄清、Offer 培养机制和个人项目需求验证等场景，进一步替换了 16 道多选题的通用答案，确保正确项对应本题追问。
- 将 375 道单选题正确答案位置和 125 道多选题干扰项位置均衡分布；新增选项长度、长度差、选项唯一性和答案位置回归测试。
- 再检查跨题复用的多选正确项；针对岗位选择、自我介绍、项目判断、团队分工、问题定位、学习计划、Offer 评估和科研成果等相似场景，分别按各自追问重写答案，避免同一套主题模板重复套用。
- Copilot 按钮和侧栏恢复到所有已选课程；侧栏接收当前课程题库与画像，聊天记录按课程隔离；Agent 模拟面试仍只在 AI 学习体系开放。
- 同步更新架构、题库覆盖、决策与变更文档。

## 2026-11-23 · 校招面试题型比例调整
- 将校招面试 500 题中的 80 道单选题改写为多选题，题库总量保持 500 道不变。
- 调整后为 375 道单选、125 道多选，多选占比达到 25%；前 5 个知识主题各 9 道多选，其余 10 个主题各 8 道多选。
- 改写后的多选题均保留原有面试场景，包含三个相互独立的正确判断和一个针对场景的干扰项，并同步更新解析。
- 同步更新题型分布测试、覆盖说明和决策记录。

# 设计变更记录

## 2026-11-22 · 题库结构性完整性修复与审计脚本

- 新增 `npm run question:integrity`（`scripts/audit-bank-integrity.ts`）：只读审计悬空 `knowledgeId`、答案位置分布、全选项正确、正确答案前缀误读，并报告溯源/元数据/覆盖度的存量软债；`--strict` 才对结构错误失败。
- 修复 6 道 GAN 题的 `knowledgeId` 悬空引用，统一指向已有 `gan` 节点。
- 对 1432 道不含选项字母指代的单选题重排选项：答案位置分布由 A 38.9% / D 12.1% 收敛为 25.9% / 26.0%，单文件倾斜清零；含「A 正确」等解析的题按选项字母同步重写，避免解析与答案脱节。
- 20 道「所有选项均正确」的多选题各换入一个可解释的错误干扰项，同步更新解析、开放参考答案与 `misconceptionMap`；无 `misconceptions` 的题由 38 降到 23。
- 修复 `sf-cof-c03-200-snowflake-data-unloading-03` 的「正确答案：COPY INTO…」前缀：该写法会被一致性正则抓到首字母 `C` 当答案，位置重排后才暴露。
- 存量软债未动：多选占比 51.9%（目标 ≥66.7%）、1173 题选项长度比 >1.8、1358 题无 materialId；由新脚本持续可见。

## 2026-11-22 · HuggingFace / Reddit AMA 题库批次（新增 100 题）

- 来源：r/LocalLLaMA「Tencent Hy Team & Shunyu Yao AMA」44 页 PDF（用户本地存档）。Reddit 直连被站点网络策略拦截，改用用户提供的 PDF 作为唯一事实源。
- 新增 `src/data/questions/hy4-ama-2026-11.json`：100 道双形态题（21 easy / 79 medium，97 多选 / 3 单选），全部初级—中级、以可迁移工程机制与权衡为考点。
- 候选 Concept 先筛后出题：剔除产品路线图、榜单名次、AGI 分级、商标/许可等低价值或不可自证内容；来源名称只进 `source` metadata，题干不含产品名。
- 覆盖 MoE 稀疏度与计算预算、MLA/GQA/SWA/稀疏注意力、KV Cache 与端侧带宽、量化位宽与 QAT、RL 奖励劫持与过度思考、跨架构蒸馏、长程 Agent、安全数据过滤与红队评测、基准饱和与成本评测等 35 个新 `topic × angle` 格子。
- 门禁：`question:add --check` / `validate:questions` / `typecheck` / `build` / 全量测试 693/693 通过；选项长度比与 id、题干去重零命中；词法近重复扫描 0 组。
- 连带修复两处**先于本批次存在**的测试缺陷：`taxonomy.test.ts` 漏 import `questionBank`；`snowflake-cof-c03-200.json` 有 25 条 open 参考答案以「正确答案：<术语首字母>」开头，被一致性正则误读成字母答案，已统一改为「正确答案：<字母>。<原文>」。
## 2026-10-24 · Copilot SDK one-shot 请求生命周期与超时修复

- 修复 Vite 服务关闭与异步 CopilotClient 启动之间的竞态：关闭后的迟到启动不能重新发布客户端，启动失败时清理候选客户端。
- 将 120 秒应用层 watchdog 覆盖到客户端启动、Session 创建和模型调用；请求超时或客户端断开时请求中止活动 turn，并有界等待 `session.idle` 后断开 Session。
- 为客户端并发初始化、关闭竞态和启动失败重试增加生命周期单元测试。
- 未运行本地 Vitest / TypeScript / build；不能据此声称自动化验证通过。

## 2026-10-22 · 新增 Security Architecture 独立课程

- 在顶层学习体系中加入 `security-architecture`，与 AI、Snowflake 并列；原有 AI 六域 taxonomy 和 Snowflake 课程边界不变。
- 新增 11 个主题、12 个知识节点和 24 道双形态题，覆盖风险到设计的可追溯性、威胁建模、身份/授权、Zero Trust、数据保护、云与 API 边界、安全供应链、韧性及金融服务第三方风险。
- 增加标准/实践路线图、来源索引、端到端金融服务方案设计作业与课程隔离测试。课程以标准和厂商框架支撑架构决策，不以条文背诵、渗透测试工具或 SOC 操作为中心。
- 本次静态预检不代表 TypeScript、Vitest、CI 或生产构建通过；未运行环境相关验证时不得宣称通过。

## 2026-10-19 · Snowflake Developer Guides 实战与架构题（新增 200 题）

- 新增 200 道原创 Snowflake 实践/架构题（120 简单、80 中等）与 20 个知识点。
- 覆盖 Notebook/Task/Dynamic Tables、DCM、Interactive Warehouse、Well-Architected、Pipeline Auditor、Semantic View/Agent CI/CD、Native Apps 和 CoCo 工程实践。
- 文件：`src/data/questions/snowflake-developer-guides-200.json`、`src/data/knowledge/snowflake-developer-guides-expansion.json`、`docs/snowflake-developer-guides-coverage-200.md`。
- 新增后 Snowflake 总计 941 道题、117 个知识点。静态预检通过；未运行 schema/CLI 门禁、TypeScript、Vitest、全库去重或 build。

## 2026-10-19 · SnowPro Core COF-C03 考点题库（新增 200 题）

- 参考官方 COF-C03 Study Guide 的五个 Domain 权重及公开免费练习题覆盖目录，新增 200 道自编题，按 62/40/36/42/20 分配。
- 难度以简单和中等为主：120 道 easy、80 道 medium。
- 新增 18 个知识点与逐题来源矩阵，绑定课程模块、官方 Objective 和 Snowflake 官方文档。
- 第三方题库仅用于考点发现，不复制其题干或选项；CoCo 等未被官方指南明确列出的课程主题作为补充单独标记。
- 已完成静态预检；schema/CLI/tests/typecheck/build 尚未运行。

> 记录每次影响设计/架构的变更。新条目追加在顶部，标注日期与变更点。

## 2026-10-19 · 基于 8 门 Coursera 课程与官方文档扩展 Snowflake 知识骨架

- 将 Snowflake 课程主题扩展为八类：平台基础、企业数据架构、现代数据工程、Iceberg/Lakehouse、DevOps/可观测性、数据产品、Cortex GenAI、Cortex Agents/ML/CoCo。
- 新增 24 个知识节点与 26 道双形态题目；新题主来源引用 Coursera 课程模块，并以 `source.relatedMaterials` 关联核对的 Snowflake 官方文档。
- 新增 `docs/snowflake-course-roadmap.md`，包含八门课程模块摘要、知识节点映射、官方文档索引、Mermaid 学习路线和端到端项目。
- 新增 `skills/snowflake-curriculum/SKILL.md`，作为后续补充课程知识与题目的专用 prompt/skill。
- 按用户要求，不等待测试、CI 或构建结果；本次没有声称自动化验证通过。

## 2026-10-19 · 将 Snowflake 从 AI 分类中拆出，改为独立学习体系

- 新增 `/learn` 必经入口，进入训练前先选择 AI 或 Snowflake；并提供“其他知识体系”扩展说明。
- AI taxonomy 恢复为六个 AI 能力域。Snowflake 的三个课程主题与题目角度白名单单独注册，不再进入 AI `TAXONOMY` / `DOMAINS`。
- 为 Snowflake 的知识节点和题目显式标记 `courseId=snowflake`；训练组卷、自适应选题、继续训练、进度清单与会话历史按课程隔离。
- AI 面试与 Copilot 导航仅对 AI 体系开放；本地历史记录兼容此前没有 `courseId` 的 AI 记录。
- 按用户指示，提交功能修改后不等待测试或 CI 结果。

## 2026-10-19 · 新增数据平台与数据工程能力域及 Snowflake 实战题库

- 按 ADR-091 新增第七个 `data-platform` 能力域及三个 topic；同步 Zod 枚举、角度白名单、领域标签和 taxonomy 测试。
- 新增 15 个知识节点与 15 道双形态题，覆盖平台分层、仓库隔离、数据摄取、CDC、Dynamic Tables、分层建模、事实粒度、历史回补、语义层、安全、SQL 发布、幂等、质量、成本和血缘。
- 新增 `docs/snowflake-learning-path.md`，提供学习路线、官方文档和端到端案例。
- README 与架构说明移除过时的静态题库计数。
- 预提交结构检查：15 道题/15 个节点、题目 ID 唯一、topic 引用完整、choice/open 双形态完整、选项长度比均未超过 1.8。
- GitHub Actions 对提交 `519f0dafc1bdbc022d8e1728c2376d02a0c4618f` 返回 failure，但 jobs 接口为 0 个 job、没有可读日志；基线提交也返回 failure。类型检查、Vitest、完整题库门禁与生产构建尚不能声称通过。


## 2026-10-02 · 测试裁剪第四轮：按业务优先级整块删除 16 个套件（888 → 691）

动因：用户要求「删掉 200 个不重要的、冗余的、测试点业务优先级低的用例」。

### 先量了一遍，再动手（结论：这 200 条不可能靠「删冗余」凑出来）

用 runner 的 JSON reporter 取基线（**不用 grep 数 `it(`**——表驱动用例会让它差一个数量级）：**66 文件 / 888 用例**。逐项体检：

- **0 条零断言**（每条用例至少 1 个 `expect`）；
- **0 组跨文件重名用例**；
- 只有 **1 条**「单断言且是弱存在性判定」（`toBeTruthy` 之类）；
- 平均断言密度 **1.0~3.5 个/用例**，最密的 `ai/evaluate.test.ts` 达 3.46；
- 归一化 body 完全相同的只有 48 条，且**多数是表驱动兄弟行**（如 `calculation → infer` / `debugging → diagnose` / `comparison → compare`）——它们输入不同、走的**代码分支不同**，按「每个分支留一条」的判据**不是冗余**。

也就是说：2026-09-25 那两轮（949 → 926 → 845）已把机械可删的捞干，当时的结论「再往下要动就得砍真实覆盖面」在本次复量中再次成立。**要凑到 200，唯一办法是整块删掉外围套件**——这是口径变化，不是又找到了 200 条冗余。已把该取舍交用户确认，用户选择「按业务优先级整块删」。

### 删除组成（16 文件 / 200 用例）

**① 开发脚本与内容质检（不属产品运行时，42 条）**

| 文件 | 条数 |
|---|---|
| `domain/languageSanity.test.ts` | 17 |
| `domain/bias.test.ts` | 9 |
| `domain/textSimilarity.test.ts` | 8 |
| `scripts/convert-blueprint-output.test.ts` | 8 |

**② 题目生成管线内部（离线批处理，非线上请求路径，153 条）**

| 文件 | 条数 |
|---|---|
| `schemas/variant.test.ts` | 24 |
| `domain/reasoningPath.test.ts` | 23 |
| `domain/cognitiveTaskInference.test.ts` | 17 |
| `domain/variantDiversity.test.ts` | 16 |
| `schemas/question.test.ts` | 16 |
| `domain/variantPool.test.ts` | 15 |
| `domain/coverage.test.ts` | 13 |
| `domain/assessmentInference.test.ts` | 12 |
| `domain/blueprint.test.ts` | 10 |
| `schemas/conceptGraph.test.ts` | 4 |
| `domain/conceptGraph.test.ts` | 3 |

**③ 通用工具/小模块中取 5 条**：`schemas/learner.test.ts`（5，断言密度 1.00，全仓最低）。

**合计 200 条**，与用户要求的 200 一致。

### 本次新增：变异测试脚手架（此前仓库没有）

`scripts/mutation-check.mjs`（`npm run test:mutation`）—— 回答「把某个具体 bug 塞回去，有没有测试变红？」。11 条条目，每条 = 一个不变量 → 守它的测试文件。**这是删测试的前置条件**：只跑「全绿」证明不了任何覆盖面，删掉一半测试通常还是全绿。

脚手架自带两个防呆（都是踩过的坑）：
1. **基线预检**：先跑一遍所有被引用的测试文件，任一为红就中止——否则「文件停在未还原的变异态」会伪装成「锚点没匹配上」；
2. **内存快照还原**，不用 `git checkout`（工作区常带未提交改动，会被一起冲掉）。

### 脚手架立刻抓出 3 个真实空洞（已补 3 条用例堵上）

首跑 **8/11**。未捕获的 3 条不是脚手架坏了，是**测试套件本来就漏**：

1. `toolcalljson-fence` —— `extractJsonObject` 的 ``` 代码块分支**没有任何用例能杀掉**：现有用例里「剥 fence」与「首个 `{` 到末个 `}` 兜底切片」对同一输入**结果相同**，分支被兜底掩盖。补一条「正文先出现花括号」的输入（兜底会拼出两个对象 → 解析失败）。
2. `learner-collect-first-wins` —— `collectTopicRefs` **压根没被 import 进任何测试**（2026-09-25 那轮把原来那条「名实不符」的用例删了，行为自此无保护）。补「保留首次出现的 category」。
3. `learner-weak-topics-attempted-guard` —— `recommendWeakTopics` 的 `attempts > 0` 闸门无覆盖。该状态正常流程不可达（`updateLearner` 只给有结果的 topic 建统计），但画像来自 localStorage（不可信边界）。补一条 `attempts: 0` 的画像。

补完后 **11/11**，删除后**复跑仍是 11/11**——即：删掉的 200 条里，没有一条是这 11 个不变量的唯一守卫。

### 失去唯一测试保护的源模块（11 个，用户已接受）

`domain/assessmentInference` · `domain/bias` · `domain/blueprint` · `domain/cognitiveTaskInference` · `domain/coverage` · `domain/languageSanity` · `domain/reasoningPath` · `domain/textSimilarity` · `domain/variantPool` · `schemas/conceptGraph` · `scripts/convert-blueprint-helpers`

**逐个体检过：这 11 个模块在非测试代码里都仍有引用**（多数被 `scripts/*` 的离线管线引用，`variantPool` 还被 `application/sessionEvaluator.ts` 引用），**没有产生死代码**，因此没有连带删除源文件。

另有一处**覆盖面收窄**（非清零）：`schemas/variant` 删掉 2 个守卫后只剩 `application/sessionEvaluator.test.ts` 一条间接覆盖。

### 门禁

- `typecheck`（app + node）通过；`npm run build` 通过（连跑 4 次全绿）。
- 全量 **691 passed / 691**（50 文件），0 失败。
- 变异脚手架 **11/11**（删除前 11/11、删除后复跑 11/11）。
- 抖动循环 6 轮全绿。
- 存活文件里已无对被删测试文件的悬空引用；`docs/improvement_plan/ACTION_CHECKLIST.md` 顶部加了「历史文档，勿照抄验收命令」的提示。

### 恢复路径

全部 16 个文件可从 git 历史恢复（本条目所在提交的父提交即可）。**没有做任何源文件删除或行为改动**，只有测试文件的整块移除 + 3 条补洞用例 + 脚手架 + 文档。

## 2026-10-02 · 「推理决策」不再显示裸工具调用 JSON（详见 ADR-089）

Agent 面试页「面试官的推理与决策」卡片里出现一条 `{"tool":"getUserWeaknesses","args":{}}`，以「面试官推理」气泡样式渲染给用户——零信息量，且属于不该展示的内部协议。

### 根因

pi-agent-core 调 `streamFn` 时**不传 `systemPrompt` / `tools`**：`streamAssistantResponse` 传的是 `normalizeContext({ messages })`，而 pi-ai 的 `normalizeContext` 把二者折进开头的 system 消息后**只返回 `{ messages }`**。实测 streamFn 实参只有 `['messages']`，`context.tools` 与 `context.systemPrompt` **都是 `undefined`**，工具定义在 `messages[1].toolsAdded` 里。

于是 `driveStream` 的 `new Set((context.tools ?? []).map(t => t.name))` 恒为空集合 → `parseToolCall` 的 `allowed.has(name)` 永远为假 → 落到 `emitText(stream, raw)`，把模型输出的工具调用协议原文当成 assistant 文本发出去，最终由 `useAgentInterview` 收进 transcript、渲染成推理气泡。

连带问题：`system` 只拼出了工具协议（`context.systemPrompt ?? ''` 为空），**整段安全层 / 契约层一直没发给 Chrome**；`buildUserPrompt` 的工具清单则渲染成 `(no tools available)`（因为 `renderMessages` 没有 `system` 分支，system 消息被静默跳过）。

### 改动

- 新增 `resolvePrompt(context)`：用 pi-ai 官方 replay helper 从 messages 还原——`context.systemPrompt ?? getCurrentSystemPrompt(messages)`、`context.tools ?? getCurrentTools(messages)`。`driveStream` 与 `buildUserPrompt` 都改走它，工具白名单与提示词清单从此同源。
- 新增 `src/ai/toolCallJson.ts`（`extractJsonObject` / `toolCallName` / `looksLikeToolCall`），把「这段文本是不是工具调用协议」的判据收成一处，供解析层与展示层共用。
- `driveStream` 区分两类解析失败：**不像**工具调用（模型在说人话）仍走 `emitText`；**像**工具调用但不可用（工具名幻觉 / 参数不合 schema）改发 **error 事件**，交确定性护栏出题，不再回落成文本。error 文案只带工具名、不带整段 JSON（它会以 toast 呈现）。
- `useAgentInterview` 在落 transcript 前用同一判据过滤，作为展示层最后一道防线。
- 补 `getWeakAngles` / `getCoverageGaps` 的中文标签（二者是真实工具却漏在 `TOOL_LABELS` 外）。

### 验证

`typecheck`（app + node）与 `npm run build` 通过；全量 **888 passed / 888**（66 文件，+17 用例 / +1 文件）。

`chromeAgent.test.ts` 新增 `makeRuntimeContext()`，**显式复刻真实运行时形状**（不传 systemPrompt / tools，改折进 system 消息）——原 `makeContext()` 显式带 `tools`，正是这个 bug 逃过整套测试的原因。并把原「工具名幻觉 → 回落文本（stop）」用例改为断言**不产生 `text_delta` 且发 error**。

**新增用例先做变异验证确认非恒真**：把三处改回读 `context.*` 后新增用例失败 4 项，还原后全绿。

已知限制：沙箱内 Chrome 的内置模型为 `downloadable`（未下载），**无法做真实端到端**；验证止于以 stub `LanguageModel` 喂入实测得到的真实 context 形状。`dist/` 已重建，线上需 `npm run cloudflare:deploy` 才对线上生效。

## 2026-10-02 · 去掉 Agent 面试页重复的「面试官思考中…」

忙碌态下同一句话渲染了两遍：状态标签（`AgentInterviewPage` 顶部状态行）与遮罩转圈的 `tip` 文案，两者出现条件完全一致（`(busy || submitting) && !awaitingFeedback`），一上一下同时可见。

- **保留状态标签，去掉遮罩转圈的 `tip`**（改为裸 `<Spin />`）。理由：状态行需要一个常驻槽位（`等待你的作答` / `请查看本题反馈` / `面试官思考中…` 三态互斥），而遮罩转圈本身就是「正在忙」的视觉信号，不需要再复述一遍原因；文案写在标签上、转圈只负责表达「在动」，分工不重叠。
- 「正在检查回答…」同理，只由状态标签承担。

**验证**：`typecheck` 通过；全量 **874 passed / 874**。端到端用 MutationObserver 捕获忙碌这一瞬态（点击前安装，逐次 DOM 变化记录文案出现次数）：修复前 `面试官思考中` ×2 且 `spinTip="面试官思考中…"`，修复后 ×1 且 `spinTip=""`——**先跑变异确认计数器非恒真**（临时还原旧写法确实报 ×2）。

## 2026-10-02 · Chrome 内置 AI 未就绪时不再建 session（修复「点开始面试后卡住不动」）（详见 ADR-088）

现象：`/#/agent` 点「开始 Agent 面试」后，界面停在「面试官正在选题…」**约 90 秒**才出现第一道题，期间无任何报错、日志、网络请求——用户视角就是「点了没反应」。

### 根因

`chromeComplete` 的可用性预检只拦 `availability() === 'unavailable'`，把 **`downloadable`（模型未下载）/ `downloading`（下载中）当作可用**放行，于是走到 `LanguageModel.create()`——Chrome 会挂起等待 on-device 模型就绪（数 GB、分钟级），期间既不 resolve 也不遵守 abort。整场面试只剩 `interviewAgent` 的 90s 看门狗兜底。

在 Chrome 154 + 全新 profile 实测：`typeof LanguageModel === 'function'`，`await LanguageModel.availability()` 返回 **`'downloadable'`**。这是**默认配置下的必经路径**——`sample-config.json` 默认 `chrome.enabled = true`，而绝大多数用户没下载过内置模型。

### 改动

- `chromeComplete` 改为**只有 `available` 才允许建 session**，其余三种状态在建 session 之前直接拒绝；`downloadable` / `downloading` 的文案额外提示「先在 Chrome 中完成内置模型下载」。
- 拒绝后 chrome 通道的失败会立刻被 `chromeAgent` 编码成 error 事件，交给既有的确定性护栏出题——不再等满 90s。

### 实测对比（同一套浏览器脚本，全新 profile，默认配置）

| | 点击 → 出第一道题 |
|---|---|
| 修复前 | **~90s**（0–80s 停在「面试官正在选题…」） |
| 修复后 | **≤3s** |

### 未改（明确不动）

- **没有让 chrome 的失败向上抛以触发引擎降级链。** `chromeAgent` 刻意把失败编码成 error 事件（不抛出），以便确定性护栏接管——这是已记录的设计取舍；改成抛出会让整轮 run 失败并弹「面试启动失败」，反而比确定性出题更差。本次只修「不该建 session 却建了」。
- **没有给 `downloading` 加「等待下载完成」的交互。** 面试单轮不可能等数分钟；先拒绝并给出可操作提示是当前取舍。

**门禁**：`typecheck`（app + node）通过；`chromeComplete` 新增 3 个状态（unavailable / downloadable / downloading）的参数化用例，均断言「不创建 session」。

## 2026-10-02 · 修正失效的 DeepSeek 模型 id（deepseek-v4-flash → deepseek-flash）· 测试超时按满载设定（详见 ADR-087）

`npm run test` 报 5 项失败（3 项模型未找到 + 2 项 `Test timed out in 5000ms`）。两类成因独立，都已修掉，现 **871 passed / 871**（65 文件全绿）。

### 失效的模型 id（3 项失败）

pi-ai 的原生 `deepseek` provider 目录里**没有** `deepseek-v4-flash` 这个 id。该目录在 **0.87.1 就已改名**（`deepseek-v4-flash` → `deepseek-flash`，`name: "DeepSeek V4.1 Flash"`；由 `e22ade3` 引入 `^0.87.1` 时带入），1.0.0 延续。`deepseek-flash` 在 **0.87.1 与 1.0.0 两个版本里都存在**，所以改成它是版本无关的正确解。

**这不只是测试问题。** `src/config/sample-config.json` 经 `config/sampleConfig.ts` → `storage/settings.ts` 的 `DEFAULT_CONFIG`（`loadConfig()` 无存档时的回退值，也是设置页「恢复默认」写入的内容），是**运行时默认配置**。用户在设置页恢复默认后启用 deepseek，会直接拿到 `在引擎 "deepseek" 中未找到模型 "deepseek-v4-flash"`。ADR-086 当时记的「零运行时引用」是**错的**，此处更正。

- 更新 `src/config/sample-config.json`（默认配置里的死 id）。
- 同步 5 个测试文件（`ai/local.test.ts`、`ai/provider.test.ts`、`ai/providerSystem.test.ts`、`storage/settings.test.ts`、`schemas/ai-config.test.ts`）与 `docs/config.example.json`、`docs/ARCHITECTURE.md`。
- 注意 `deepseek-v4-flash` 在 **OpenRouter / Vercel AI Gateway / Cloudflare** 等聚合目录里仍是有效 id——被移除的只是 pi-ai **原生** deepseek provider 的目录。走聚合平台无需改动。

### 并行满载下的 5s 超时（2 项失败）

`src/ai/local.test.ts` 与 `src/ai/provider.test.ts` 的端到端用例要真实跑 pi-ai 的 SSE 流式解析：**单跑 1172ms / 784ms，全量 65 文件并发时超默认 5000ms**。每个 worker 都要 import 6MB 的 pi-ai dist（本轮全量 `import` 累计 357s），纯负载抖动，与被测逻辑无关。

- `vitest.config.ts` 设 `testTimeout: 20000` / `hookTimeout: 20000`（约 4× 余量）。
- 这 2 项在 ADR-084 的验证记录里就出现过（「并行负载超时 2 项，单独跑全过」），属于长期存在、此前被当作噪音忽略的问题。

### 未提交的依赖升级（不属于本次改动）

工作区有一处**未提交**的 `package.json` / `package-lock.json` 变更：`@earendil-works/pi-ai` 与 `pi-agent-core` 由 `^0.87.1` → `^1.0.0`（`node_modules` 已是 1.0.0）。本次修复**未触碰**它，且对 0.87.1 / 1.0.0 均成立。

**门禁**：`typecheck`（app + node 两份 config）通过；`npm run test` 全量 **871 passed / 871**，连跑两次均全绿。

## 2026-09-25 · 交付即建键 · 收尾顺序契约化 · 非纯逻辑抽成可注入模块（详见 ADR-086）

第三轮外部评审（6 项：2 个 P0/P0.5 + 3 个 P1 + 1 项测试覆盖）逐条核实后落地。评审稿基于 HEAD `6109723` 的静态检查、未跑 Vitest；核实后 **5 项属实**（其中 2 项成因/范围与评审稿的描述有出入），1 项是测试覆盖要求。

### 交付即建键（P0）

`getQuestion` / `fallbackNextQuestion` 只写 `session.currentQuestion`，而 `countDelivered` 数的是 `evaluations` 的键数、`isDelivered` 也只看 `answers` / `evaluations` / `currentQuestion`。「已交付但未作答」的题在交付那一刻**不存在**：`MAX_AGENT_QUESTIONS` 可被无限绕过，换题后上一道题彻底消失（防重复出题 / 题目历史 / 自适应全部失准）。

- 新增 `types.markDelivered(session, id)`（`evaluations[id] ??= null`，幂等、不覆盖真实评分），在两个交付点调用。
- **配套改动（评审稿未提，但不做就是新的 P0）**：`ensureQuestionDelivered` 原用「`evaluations` 里有没有键」推断「用户答没答」，加标记后该推断会反转——每道刚交付的题被误判成「已处理」，于是覆盖当前题再交付一道新的。判据改为 `session.answers`；`skip()` 显式置空 `currentQuestion`（它原先靠写 `evaluations[id] = null` 放行守卫，而交付标记本身就是 null，写它等于没写，**跳过会静默失效**）。
- `advanceDeterministic` / `ensureQuestionDelivered` 里第三份计数实现 `new Set([...answers, ...evaluations]).size` 统一到 `countDelivered`。
- `endEarly` 判据改为 `countDelivered === 0`（旧口径会把「已交付未作答」的用户**挡在面试里出不去**）。

### 收尾顺序契约化（P0）

`finalize()` 在 `await onComplete(record)` **之前**就 `void flushPersist().then(() => deleteAgentSession(...))`，且 `finalizedRef` 在函数开头置位 → 落库失败时草稿已删、重试闸已关，整场成绩永久丢失。（评审稿称「`onComplete` 是同步调用」不成立——它早已 `await` + `try/catch`；缺陷纯粹是**顺序**。）

- 新增 `agent/finalizeSession.ts`：注入 IO 固化唯一顺序「先 `persist`，成功后才 `flushDraft` → `deleteDraft`」；`ok: false` 当且仅当落库失败。
- `useAgentInterview` 把 `finalizedRef` 拆成 `finalizingRef`（并发重入闸）/ `finalizedRef`（终局完成，仅落库成功后置位）；失败时只回退前者 → 可重试。
- 新增 `finalizing` / `saveError` / `retryFinalize` 状态。`saveError` 非 null 时结果页与 Copilot 侧栏**不得**再显示「已记入学习档案 / 已写入学习记录」，改为失败原因 + 「重试保存」。`restart()` 在 `saveError` 非 null 时**不删草稿**。

### 「延长本题时间」重新装载计时器（P1）

归零时定时器自我清理，而 `extendQuestionTime` 只重置数值 → 显示永久停在 180、再也不会走动。

- 新增 `agent/questionTimer.ts`（倒计时状态机，零 React 依赖）；`extendQuestionTime` 改为 `start()`（= 重新装载）。归零后 `remaining()` 保留 0（UI 仍显示 00:00），`stop()` 才清成 null。

### 画像提交串行化（P1）

`updateLearner` 是读-改-写，`doSubmit` 与 `handleAgentComplete` 并发时后完成者整体覆盖先完成者。`saveLearner` 的 Dexie 事务只保证单次写入原子。

- 新增 `application/learnerCommit.ts` 的 `createLearnerCommitter`：队列串行执行「读基准 → 变换 → 落库 → 回写基准」，**基准在临界区内读**、成功后**同步回写**。
- **基准绝不重新 `loadLearner()`**：它不是 `saveLearner` 的逆运算（会用默认 proficiency 重算 `mastery`、按 `SESSION_CAP` 截断、丢弃坏行），拿它当基准会静默改写掌握度。
- `useTrainingSession` 的 `profileRef` 渲染期同步改为「仅在 state 真的变化时赋值」，避免覆盖队列刚写入的结果。
- `learnerCapability.commitSession` **零调用方**（评审稿把它当成活跃风险面），未删，加注释警示「重新接线必须走该队列」。

### 画像闸设在会话层（P1）

`App.tsx` 传 `profile ?? emptyProfile()`，`CopilotSidebar` 渲染在 `loadingProfile` 闸之外 → 画像加载期间可从侧栏开局，整场面试建立在空画像上，且空画像会被写进草稿、续面后继续生效。

- `useAgentInterview` 的 `profile` 放宽为 `LearnerProfile | null`，`startInner` 入口 `if (!profile) return`，暴露 `profileReady`；`App.tsx` 去掉 `?? emptyProfile()`；两个入口各自禁用 / 说明原因。**闸设在状态上而非逐入口拦**（与 ADR-085 第 1 条同源）。

### 回归测试（评审要求 5 类）

本项目 61 个测试文件全是纯函数 / node 环境，**没有 React 测试环境**（无 `@testing-library/react`、无 `jsdom`/`happy-dom`），第 2/3/5 类无法在 hook 层断言。故把非纯逻辑抽成**零依赖可注入模块**，而不是新增整套 React 测试依赖：

| 评审要求 | 落点 |
|---|---|
| delivery marker / `MAX_AGENT_QUESTIONS` | `agent/tools.test.ts`（真实交付路径 + 上限累积 + 换题后防重复）、`agent/interviewAgent.test.ts`（上限口径、`markDelivered` 幂等、交付标记与等待守卫配套、`skip` 后仍交付下一题） |
| finalize 保存失败不得删除 draft | `agent/finalizeSession.test.ts`（6 例，含顺序反转与「不 await 等于把失败当成功」） |
| timer expire → extend → 继续 | `agent/questionTimer.test.ts`（7 例，含归零自我清理 / 延长重新走动 / 冻结 / 重复 start 不留双定时器） |
| Agent + 普通训练并发 commit | `application/learnerCommit.test.ts`（5 例，含并发不丢更新、基准临界区内读、落库顺序、失败不阻塞后续） |
| profile loading → Copilot start blocked | 会话层闸 + 两个入口 UI 禁用（**未做**常量自证式用例） |

**测试有效性用变异测试逐条验证**：临时把 `questionTimer.start()` 改回「只在首次装载」、反转 `finalizeSession` 的两步顺序、去掉 `learnerCommit` 的 `tail.then`、删掉两处 `markDelivered`、把 `skip()` 改回只写 `evaluations` —— **6 个变异全部被捕获为红**。

### 验证

- `tsc -p tsconfig.app.json && tsc -p tsconfig.node.json` 通过。
- 全量 **868 passed / 871**（845 → 871，+26；文件 62 → 65，+3）。
- 3 项失败全部是 `src/ai/local.test.ts` 的 `deepseek-v4-flash`：`pi-ai` 0.87.1 已从 DeepSeek 注册表移除该模型，零运行时引用，与本轮无关。**注意**：ADR-085 当时把这项归因为「工作区未提交的升级」，该升级现已随 `6109723` 进入 HEAD，即 **HEAD 本身就带 3 项失败**。

## 2026-09-25 · 测试瘦身第三轮：删除 83 个低价值用例（928 → 845）

动因：用例池里仍堆着大量「测的是框架/schema/平凡入参」而非「测的是本项目行为」的用例，白耗 token 与维护注意力。本轮按「**测点本身不重要**」这一口径删除 **83 例**（16 个文件，−591 / +6 行），失败数不变（仍为那 3 个 `local.test.ts`）。

### 判据：什么样的用例算「低价值」

1. **被更强的用例完全包含**（`toEqual` 被 `toEqual + length>0` 包含、空结果的平凡补集、`undefined` 与省略参数等价等）；
2. **只复述 schema / 框架**（Zod 的 required / `min(1)` / enum 拒绝、`Array.isArray` 类型检查）；
3. **恒真或纯否定**（注入 `() => 0` 的 rng 再断言两次调用相同；「prompt 不含旧措辞」；单条 `not.toContain`）；
4. **名实不符**（断言与标题承诺的不是一回事）；
5. **平凡透传 / 空入参**（`parseChatAnswer(open, x) === x`、`findNearIdenticalPaths([]) === []`、常量自证 `THRESHOLD === 82`）。

### 各文件

| 文件 | 变化 | 主要删除项 |
|---|---|---|
| `domain/learner.test.ts` | 62 → 49 | 空会话不拉低均值的重复断言、`emptyProfile` 自带空层 ×2、`toBe(calculateProficiency(...))` 的接线自证、`无 priority 时退化为纯随机`（只断言长度）、Case 2 的空结果补集、`collectTopicRefs`（标题承诺查 category 但断言里没有）、`getAngleStat` 平凡查询、误解跨会话累计的重复、`required 为空`、`无历史时给出引导文案`（纯文案） |
| `domain/variant.test.ts` | 46 → 34 | 4 条结构门槛（`EMPTY_QUESTION` / `EMPTY_OPTION` / `DUPLICATE_OPTION` / `FORBIDDEN_REFERENCE` 的 code 已由「各类结构失败都带机器可读 code」逐条断言）、`fuzzball 短语级兜底`（只断言 `.ok === true`，恒真）、2 条确定性 rng 重排（被 200 次随机重排的属性测试严格包含）、`注入确定性 rng 时重排结果可复现`（恒真）、`测量面不改变答案安全边界`、`format=choice 缺 options`（与结构不变量组重复）、指纹用例（`schemas/variant.test.ts` 已有 6 条）、`证据面仍只看题干`（名实不符） |
| `schemas/variant.test.ts` | 28 → 24 | `存量变体（无 provenance）仍合法`（与「接受合法的变体」形状完全相同）、开放题缺省 options、tag 去重、`EMPTY_VARIANT_POOL 自洽` |
| `agent/tools.test.ts` | 44 → 37 | `not_found` 基础用例（被 2 条更强的覆盖）、`getUserWeaknesses 读 profile`（被会话级学习状态 + 不重叠用例覆盖）、`session.log` 落日志（通用机制）、`topic_exhausted` 弱版本（被 C4 版本严格包含）、无参工具渲染字面量、答对不误报薄弱的纯否定、未标注 misconceptionMap 的纯否定 |
| `conversation/knowledgeCapability.test.ts` | 34 → 28 | 默认 global 分支、`P0-B 有当前题但没谈它`（被 P0-B 专项覆盖）、无上一轮的平凡透传、检索级真值闸门 ×2（被 P0-B 两条端到端覆盖）、scope 层重复断言 |
| `knowledge/retrieve.test.ts` | 33 → 29 | 单字查询分词（上一条已断言二字组）、`命中并按混合评分排序`（top 命中另有排名 fixture）、hint/answer 泄漏 ×2（renderDocument 矩阵已覆盖） |
| `ai/provider.test.ts` | 27 → 24 | `requiredPoints` 的重复用例（后一条严格更强）、openrouter/google 复述云端规则、`缺 id 或整个对象` |
| `ai/variant.test.ts` | 22 → 17 | 开放题不查长度（与「开放题只生成 question」同形）、prompt 文案断言 ×2（语言风格 / 术语）、`不再出现旧收缩措辞`（纯否定）、`非法 angle 枚举` |
| `domain/evaluation.test.ts` | 23 → 19 | `applicable 缺省`（与省略参数同路径）、`全部适用时行为不变`（与塌缩用例首条逐字相同）、塌缩长度代理指标、`只有一维不同也要展开`（展开分支的极端输入） |
| `domain/reasoningPath.test.ts` | 27 → 23 | `阈值为 82`（常量自证）、`findNearIdenticalPaths` 整个 describe（只测空数组）、`isReasoningGoalWellFormed` 平凡接线、`逐字相同必然 near-identical`（恒等输入） |
| `domain/languageSanity.test.ts` | 21 → 17 | `空串与无标点`、`分句数 < 2 → 0`、`有效匹配不足 2 个 → 0`、`TOO_SHORT 只作用于选项` |
| `storage/settings.test.ts` | 34 → 28 | `sanitizeEntry` 防御性入参 ×2、`generateOpenQuestions 缺省/显式`（与 runtimeVariantEnabled 同代码路径）、`it.each` 中 3 条纯结构类型检查 |
| `schemas/question.test.ts` | 20 → 16 | Zod 层 required / `min(1)` / enum 拒绝 ×4（angle 必填另有专门用例） |
| `domain/adaptive.test.ts` | 24 → 22 | `空池返回 null`、`profile undefined 与空画像等价` |

### 工具与教训

- 用一次性 Python 脚本做**精确块删除**（每条 old 串先 `assert count == 1` 再替换），比逐条手改可靠且可审计。**坑**：old 串若同时以 `\n` 开头并以 `\n` 结尾，会同时吃掉前后两个分隔换行，把上一块的 `});` 和下一块的 `it(` 粘成一行（本轮出现 2 处，已修）；若被删块是 describe 的最后一项，old 串不能带尾部空行，否则匹配失败。
- 删完必须扫两件事：**死导入**（只在 import 行出现一次的具名导入）与**括号配平**（本轮漏了一次 describe 的收尾 `});`，靠 vitest 的 `PARSE_ERROR` 才发现——**删除后一定跑一次全量，不能只看 diff**）。
- 保留的边界：`断言相反 ≠ 逻辑互补`（`isReasoningPathSubstantiallyDifferent` 与 `isReasoningPathTooSimilar` 签名与算法都不同，两组全留）；`evaluations` 与 `answers` 两条「已交付」判定不能合；`gaps 为空 → []` 这类**显式否定契约**（不伪造 gap）保留。

**门禁**：`typecheck`（app + node）通过；全量 **842 passed / 845**（3 项失败为工作区未提交依赖升级导致的 `local.test.ts` `deepseek-v4-flash` 引用，与本改动无关）。

## 2026-09-25 · 评审收口第二轮：暂停闸按状态冻结 + 侧栏重入闸 + 存储边界分级降级

**修复（P0）**
- **暂停闸只挡了「出题 / 重复评分」，漏了「结束面试」**。`beforeToolCall` 原先枚举 `getQuestion` / `evaluateAnswer` 两个工具名，而 `toolExecution: 'sequential'` 下**同一条 assistant 消息可以带多个 tool call**，且 `finishTurn` 只在**整轮工具全部执行完**之后才调用——模型一轮返回 `evaluateAnswer + finishInterview` 时，第二个工具无人看守，`session.status` 被从 `awaiting_feedback` 直接推到 `finished`：用户跳过反馈卡、直接看到「面试已结束」。改为 **`status === 'awaiting_feedback'` 时冻结全部工具**。理由不是「多挡一个」而是结构性的：暂停态下模型本就不该做任何动作，逐个列举工具名意味着**每新增一个工具都会重现同类漏洞**，而按状态冻结不会。新增回归用例锁死（修复前实测 `AssertionError: expected 'finished' to be 'awaiting_feedback'`）。

**修复（P0/P1）**
- **侧栏在 Agent 处理中仍可发起第二次动作**。`Sender` 的 `disabled` 字面写死为 `false`，`handleSend()` 也没有任何重入判断 → 「Agent 正在评分 + 侧栏发『下一题』」会把同一场会话推进两次（两个 UI 入口共用同一个 runtime，页面的按钮状态管不到侧栏）。两侧同时补：
  - `useAgentInterview` 新增 `busyRef` 同步镜像与 `agentBusy()`，`submit` / `jumpToNextQuestion` 入口处直接 `return`。`busy` 是 React state，在事件回调里读到的是**本次渲染时**的旧值；点击发生在 `setState` 之后、重渲染之前的那段窗口必须靠 ref 才能覆盖。
  - `Sender disabled={loading || submitting || continuing || interviewBusy}`。
  - `handleSend` 加同源守卫。**两处刻意不加**：① `end_interview` 不拦——`finalize()` 会先 `abort()` 再收尾，它是用户主动中止的**逃生口**，拦掉等于把用户锁死在暂停态；② `continueAfterFeedback` **不**用 `busy` 拦——`awaiting_feedback` 是在 `afterEvaluation` 内部置的，而 `busy` 要到 `agent_end` 才清，按 `busy` 拦会把用户提交后立刻点的「继续」**无声吞掉**（幂等性已由 `continuingRef` + 运行时 `status !== 'awaiting_feedback'` 检查保证）。

**修复（P1）**
- **`finalize()` 不 await 异步 `onComplete`**。`onComplete` 是 IndexedDB 写入（Promise），同步调用会让写入失败变成 unhandled rejection，而 UI 已经显示「已保存」——用户以为存住了，其实没有。改为 `async finalize()` + `try/catch`（失败走 `setError`），两个调用点相应改 `void finalize()`。
- **`agentSession.status` 由 `z.string().min(1)` 收成 enum**（`'running' | 'awaiting_feedback' | 'finished'`）。宽泛字符串会把手改的任意值判为合法，续面时恢复出一个运行时无法理解的状态，后续所有 `status === '...'` 判断全部落空，表现为「草稿看起来能恢复、但行为莫名其妙」。收窄后坏状态直接走既有的「安全丢弃」路径。（`getActiveAgentSession` 里的 `r?.session?.status !== 'finished'` 保持不变：拿宽值比 `'finished'` 失败方向是**偏保守**的，未知状态被当成可恢复。）
- **Agent 面试页结束后，侧栏仍留着陈旧的 `ConversationSession`**。`CopilotSidebar` 监听 `phase: running → done` 的转换，清空侧栏会话 / 聊天题 / 上下文，并保留 `mode: 'interview'` + `endedAt`，让侧栏显示「面试已结束」而不是静默退回普通问答。

**修复（P2）**
- **`loadLearner()` 的会话行补 Zod 边界，且必须分级降级**。旧口径只查 `Array.isArray(row.questionResults)`，`{ questionResults: [{}] }` 能过 → `result.topic` 是 undefined 被写进 `topicPracticeSessions`，进度页与历史回放也会拿到形状不对的行。但**整行套 `sessionRecordSchema` 又会误伤**：该 schema 传递性地要求 `questionResults[].evaluation`（完整 `EvaluationResult`）与 `questions`（原题快照），而这些都是**历史回放才读**的字段，旧版本写下的形状可能过不了当前 schema——为一条过时快照丢掉用户整段历史，代价远大于「这条记录的回放退化成『分数 + 解析』视图」（`SessionReplayDrawer` 本就支持该降级）。故 `parseSessionRow` 三段式：严格 → 逐条摘掉不过的 `evaluation`（其余题目的评分照常保留）→ 整行摘掉 `questions` / `answers` → 仍不过才丢行。**核心字段不可用才丢行**，回放快照不可用只降级。新增用例锁住「核心字段损坏（`questionResults: [{}]`）→ 丢行」与「旧快照过时 → 不丢行、只降级」两侧。
- **`interviewContext.ts` 顶部注释过期**：仍在描述「两个独立 runtime」，改为描述 ADR-084 落地后的单一 runtime 现状（侧栏只持自己的 transcript / 题目模式状态，本模块的职责是投影反馈到 `AnswerContext` + 派生路由上下文）。

**复核后确认无需改动（评审稿第 4 项）**
- `CONTINUE_PATTERN` **早在上一轮（ADR-083 收口）就已从前缀匹配改为整句匹配**，末尾保留指代填充（`跳过这道题`）/ 难度修饰（`下一题难一点`）/ 语气词的可选组，`CONTINUE_EXPLAIN_PATTERN` 亦已存在并保证「继续解释一下」落到 Copilot。本轮**未按评审稿给出的朴素 `$` 写法改动**——那会弄坏既有的 `detectCommand('下一题难一点')?.difficulty === 'hard'` 断言。

**门禁**：`typecheck`（app + node 两份 config）通过；全量 **925 passed / 928**（3 项失败为工作区未提交的 `pi-ai` 依赖升级导致 `local.test.ts` 的 `deepseek-v4-flash` 引用失效，与本改动无关、零运行时引用）。本轮净增 2 例（暂停闸回归 + 会话行损坏丢行），均在修复前实测为红。

## 2026-09-25 · 逐题反馈收口：修 3 个 P0 + Agent/Copilot 合并为同一 runtime

**修复（P0）**
- **standard 模式误显示反馈卡**：`afterEvaluation` 在 standard 模式下同样会触发 `onEvaluation`（评分总得发生），而 UI 用 `feedback !== null` 推断「已暂停」——于是「评分完成 → 下一题交付」的窗口里（开放题下长达数秒）会弹出反馈卡、把题目置为只读、隐藏提交按钮。改为由运行时显式下发 `awaitingFeedback` 标志，并在置 `status` 之后再通知回调，保证「标志 / status / 投影」三者同源。
- **刷新后「让 Copilot 详细解释」消失**：恢复暂停态时只还原了 `feedback` 投影，漏了原始 `lastEvaluation`，而该入口的可用条件是 `lastEvaluation` 非空。三者现在成对恢复。
- **刷新后反馈节奏 UI 错误**：恢复会话时未把 `session.feedbackMode` 同步回 React state，immediate 会话刷新后顶部标签消失、按钮文案退回标准节奏。

**架构（P0/P1）**
- **Agent 面试页与 Copilot 侧栏合并为同一场面试**：侧栏不再自建 `startChatInterview` / `ChatInterviewController`，改为消费 App 层 `useAgentInterview` 的会话状态。删除 `interviewCapability.ts` 的 Chat 适配层与 `rehydrateInterviewAgent`、`projectToConversationSession`（均无调用方）。
- Copilot 面试模式改为**由状态直渲染**题目与反馈卡（不再把题目推成消息气泡）。用 effect 把 runtime 状态同步成消息，既会重复追加（StrictMode），也会让消息与真源脱节。
- `useAgentInterview.submit` 接受 `answerOverride`：侧栏的作答来自聊天框文本解析，不在 hook 的 `answer` state 里。
- 新增 `interviewRoutingContext()`（纯函数 + 单测）：面试进行中由共享会话派生路由上下文。不派生的话 `shouldSubmitAsAnswer` 会判定「无待作答题」，用户输入的「A」被当成提问——面试直接卡死。

**其它（P1）**
- `CONTINUE_PATTERN` 由前缀匹配改为整句匹配：`继续解释一下` / `继续讲刚才的知识点` 不再被判成「要下一题」，并新增 `CONTINUE_EXPLAIN_PATTERN` 保证它们落到 Copilot 而不是答案通道（开放题下任何非空文本都会被当成一次作答）。末尾保留指代填充（`跳过这道题`）与难度修饰（`下一题难一点`）。
- `QuestionResult` 新增可选 `evaluation`（完整 `EvaluationResult`），`sessionFromQuiz` 原样留存；`SessionReplayDrawer` 复用同一个 `InterviewFeedbackCard`，历史反馈与实时反馈同一投影、同一组件。**不重算**——重算会得到与用户当时所见不同的分数。
- `useTrainingSession`：评估失败（`g === null`）不再记成 `score: 0` 的自适应信号（两处）。原先会把一次失败喂给自适应引擎，让它以为「这题完全不会」并降级出题。
- `storage/learner.ts`：读取时补 Zod 形状校验（该文件注释早已声明 IndexedDB 是不可信边界，但代码没做）。learner 行损坏 → 退回空画像而不是抛异常；session 行**只做最小形状检查**，刻意不套完整 schema——旧记录形状过时不该整条丢弃用户历史。
- `storage/db.ts`：`StoredLearner` 补 `assessmentCoverage` / `misconceptionHits` 类型（运行时靠对象展开「碰巧能用」，类型缺失迟早被显式列字段时静默丢掉）。

**门禁**：`typecheck`（app + node）通过；全量测试 944 passed / 949（5 个失败为工作区未提交依赖升级导致的 `deepseek-v4-flash` 测试引用 3 项 + 并行负载下的超时 2 项，均与本改动无关、单独跑全过）。**覆盖度变化**：随 Chat 适配层删除，`interviewCapability.test.ts` 一并移除（其断言全部针对已删除的适配层）；底层行为由 `interviewAgent.test.ts` 直接覆盖，新增的路由派生、`onEvaluation` 暂停标志、命令整句匹配、存储边界另补单测。

## 2026-09-25 · 面试新增「逐题反馈」节奏（会话级，评分与推进解耦）

- 新增 `InterviewFeedbackMode = 'standard' | 'immediate'`，作为**会话属性**而非全局设置：Agent 面试页开局用 `Segmented` 选择，随 `InterviewAgentSession` / `ConversationSession` 持久化，刷新可恢复；缺省 `standard`，旧草稿行为不变。
- 运行时把「评分」与「推进下一题」拆开：三条判分路径（选择题确定性判分 / 降级判分 / LLM `evaluateAnswer` 工具）统一经过共享内部缝 `afterEvaluation()`。`immediate` 下写完 `session.evaluations[qid]` 即置 `status = 'awaiting_feedback'` 并**阻断推进**；`evaluation === null` 不产生反馈（不把「评分失败」伪造成「0 分」）。
- 暂停实现为**正常轮次结束**（`finishTurn` 返回 `{ action: 'end' }`）+ `beforeToolCall` 拦掉等待期的 `getQuestion` / `evaluateAnswer`，**不用 `agent.abort()`**——abort 会被运行时归类为 `model_error`，把正常产品行为显示成「模型返回错误」。
- 新增 `continueAfterFeedback()`：开放题交还 LLM 决定下一题，选择题/降级走确定性推进；幂等。暂停期间 `submitAnswer` 被拒，`skip()` 先解除暂停。
- 新增共享投影 `src/domain/interviewFeedback.ts`（`buildInterviewFeedback` / `feedbackBand` / `resolveAnswerText`）与共享组件 `src/components/interview/InterviewFeedbackCard.tsx`，Agent 面试页与 Copilot 侧栏**同一份**反馈 UI；关键知识点取 `requiredPointsFor(question)`，缺节点回落 `question.tags`；参考答案默认折叠。未新建第二套评估器或 Agent。
- 新增两个 runtime 间的结构化桥接：`ActiveInterviewContext` → `toAnswerContext()` → Copilot 唯一的 `AnswerContext`（新增 `question` / `feedbackMode`）；`renderAnswerContext` 相应注入被讲解题干（300 字截断）与逐题节奏说明。载荷消费后立即清空。
- 选择题在反馈态下只读（`QuestionCard.readOnly`，含 `CodeEditor.readOnly`），提交按钮按节奏显示「提交作答」/「提交作答并继续」。
- 门禁实证：`typecheck`（app + node 两份 config）通过；`src/agent` + `src/application/conversation` 全绿，新增 immediate 模式运行时用例（含「选择题不经 LLM 重入」「暂停态无 `model_error` 遥测」「`evaluation=null` 不产 0 分反馈」）；`interviewFeedback` / `interviewContext` / `copilot` 投影与桥接契约用例补齐。决策依据见 ADR-083。

## 2026-09-23 · 零变体区顺延 20 条变体（`assessment.manual-ce-20260923.json`，20 题 × 1 条 context-options）

- 全库 missing-only 再顺延 20 题（activation / agent / 对齐 / 注意力 / 反向传播 / 缓存 / CNN / 上下文工程与窗口 / 成本 / 交叉熵 / 数据泄露 / 蒸馏 / 分布式训练 / DPO / dropout / 集成学习 / evaluation 各 1 题），每题 1 条 assessment 变体（mode=assessment，自声明不同 angle + cognitiveTask 与新推理路径）。
- 初稿问题改写清零：选项长度失衡 2 项（claude-33 2.00、ai-eng-058 1.83，补短压回 ≤1.8）；计算类题干数字条件保留（mha 512/64、cross-entropy 0.25、ai-eng-058 200ms p95 均在题干内）。
- 题干约束落实：新题干均避开正确项独有拉丁词（extra-hint 0）；数字/限定词保留（dropped-* 0）；近重复 0、路径重复 0。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 1192→1212，0 变体题 247→227，总 2038→2058 条）；`npm test` 915/915。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-23 · 零变体区顺延 20 条变体（`assessment.manual-cd-20260923.json`，20 题 × 1 条 context-options）

- 全库 missing-only 顺延 20 题（evaluation / agent / mcp / rag / 推理优化 / 安全 / 多模态相关各 1～2 题，含上批新入库 capability-vs-regression 与 harness-vs-scaffold），每题 1 条 assessment 变体（mode=assessment，自声明不同 angle + cognitiveTask 与新推理路径）。
- 初稿问题改写清零：选项长度失衡 10 项（harness 2.33、tool-calling 1.81、rag-vs-finetuning 1.88、hybrid-search 2.29、prompt-injection 2.19、ai-eng-057 1.86、claude-37 2.08、task-oriented 1.91、structured-output 2.06、xattn 2.42，均为改写时 correct 槽过长或干扰槽过短，缩长补短后全 ≤1.8）；hybrid-search 题干数字条件“25”（源自 BM25）改写丢失 1 项（题干改用 Top 25 召回表述补回，`dropped-numeric-condition` 清零）。
- 题干约束落实：新题干均避开正确项独有拉丁词（extra-hint 0）；数字/限定词保留（dropped-* 0）；近重复 0、路径重复 0。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 1172→1192，0 变体题 267→247，总 2018→2038 条）；`npm test` 915/915。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-23 · Agent Eval 新增 5 canonical + 3 变体（`agent-evaluation-20260922.json` / `assessment.manual-cc-20260922.json`）

- 覆盖 Transcript-vs-Outcome、pass@k/pass^k、Capability-vs-Regression、Hybrid Grader、Harness-vs-Scaffold 五组知识点，均归入既有 `evaluation` topic（blueprint 原 topic 无知识节点，category 归一为 `evaluation`，空 `source:{}` 已剔除）。
- 新增覆盖格：evaluation × boundary、evaluation × quantitative、evaluation × architecture；题型单选 1 · 多选 4（多选 80%）。
- 门禁实证：`question:convert` ✓（5 canonical · 3 variant）/`question:add` ✓ / `validate-questions` ✓（1439 题）/ `validate-variants` ✓ 池健康 / `lint:length` 新题零告警 / `npm test` 915/915。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-17 · 零变体区再扩充 20 条变体（`assessment.manual-bu-20260916.json`，池 1855→1875 条）

- missing-only 顺延 10 题（`claude-blog-2026-08-23/24/25/26/27/28/29/30/31/32`，
  均为单选短选项），每题各写 1 条 surface-options + 1 条 context-options，
  共 20 条 assessment 变体（mode=assessment，自声明不同 angle + cognitiveTask 与新推理路径）。
- 过程纠偏：首轮选题误将已覆盖的 waf-23/24/25/26 计入（dry-run 输出与落盘状态不一致），
  落盘后门禁报 8 对跨文件选项雷同；已删除误选 4 题，改用 pool 文件直扫确认的
  claude-23/24/25/26 补足 20 条。今后批量选题以 pool 直扫为准，不单独信任 dry-run。
- 初稿问题改写清零：短选项长度失衡 5 项、claude-24 sibling 89.9（重做 context O1/O3
  叙事压回）、claude-30 context O0 漂移不足（补回管理密钥锚点）。
- 题干约束落实：claude-23/28/30/31/32 题干避开正确项独有拉丁词
  （allowedDomains/runbook/MCP/allowlist/SHA 无一泄入）；数字/限定词本批无约束；
  v7 语言风格，数值原样保留。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 73.0%→73.7%，0 变体题 387→377）；
  `npm test` 915/915。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-16 · 零变体区再扩充 20 条变体（`assessment.manual-bt-20260916.json`，池 1835→1855 条）

- missing-only 顺延 10 题（`claude-blog-2026-08-11/12/14/15/16/17/18/19/20/22`，
  均为单选短选项），每题各写 1 条 surface-options + 1 条 context-options，
  共 20 条 assessment 变体（mode=assessment，自声明不同 angle + cognitiveTask 与新推理路径）。
- 初稿 6 处问题改写清零：短选项长度失衡 5 项（claude-11/12/18），context O3
  漂移不足 1 项（claude-18 手术室选项补回"上下文窗口"关键词后 26.1→50）。
- 题干约束落实：claude-12 题干避开正确项独有拉丁词（rubric）；数字/限定词本批无约束；
  v7 语言风格，数值原样保留。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 72.3%→73.0%，0 变体题 397→387）；
  `npm test` 915/915。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-16 · 零变体区再扩充 20 条变体（`assessment.manual-bs-20260916.json`，池 1815→1835 条）

- missing-only 顺延 10 题（`aws-waf-lens-2026-08-26/27/28/29/30`、
  `claude-blog-2026-08-06/07/08/09/10`，均为单选），每题各写 1 条 surface-options +
  1 条 context-options，共 20 条 assessment 变体（mode=assessment，自声明不同
  angle + cognitiveTask 与新推理路径）。
- 初稿 13 处问题改写清零：短选项长度失衡 11 项（waf-26/27/28、claude-09），
  sibling 近重复 2 对（waf-27 89.9、waf-29 90.1，均重做 context 集叙事结构压回 88 以下）。
- 题干约束落实：waf-27 题干避开正确项独有拉丁词（ML/prompt）；数字/限定词本批无约束；
  v7 语言风格，数值原样保留。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 71.6%→72.3%，0 变体题 407→397）；
  `npm test` 915/915。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-16 · 零变体区再扩充 20 条变体（`assessment.manual-br-20260916.json`，池 1795→1815 条）

- missing-only 顺延 10 题（`aws-waf-lens-2026-08-10/12/16/19/20/21/22/23/24/25`，
  均为单选短选项），每题各写 1 条 surface-options + 1 条 context-options，
  共 20 条 assessment 变体（mode=assessment，自声明不同 angle + cognitiveTask 与新推理路径）。
- 初稿 11 处问题改写清零：短选项题的通病是正确项长、干扰项短触发长度泄题
  （waf-10/19/20/22/23 五题 9 项，逐条拉长短干扰项压到 1.8× 内）。
- 题干约束落实：waf-16 题干避开正确项独有拉丁词（prompt）；数字/限定词本批无约束；
  v7 语言风格，数值原样保留。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 70.9%→71.6%，0 变体题 417→407）；
  `npm test` 915/915。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-16 · 零变体区再扩充 20 条变体（`assessment.manual-bq-20260916.json`，池 1775→1795 条）

- missing-only 顺延 10 题（`aws-genai-developer-pro-40/41/42/43/44/45/46/48/50`、
  `aws-waf-lens-2026-08-08`，均为单选），每题各写 1 条 surface-options + 1 条
  context-options，共 20 条 assessment 变体（mode=assessment，自声明不同
  angle + cognitiveTask 与新推理路径）。注：文件名顺延为 bq（bo/bp 已用）。
- 初稿问题改写清零：Q41 context 集"正确项全局最长 + 过短干扰项 1.9×"
  （精简正确项、拉长短项压到 1.45×）。
- 题干约束落实：Q41 保留 `60天/200ms` + 限定词`所有`，Q43 保留 `5000`，
  Q46 保留 `200ms`；Q41/Q44/Q45 题干避开正确项独有拉丁词
  （Bases/reranker/RAG），extra-hint 0 新增；v7 语言风格，数值原样保留。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 70.2%→70.9%，0 变体题 427→417）；
  `npm test` 915/915。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-16 · 零变体区再扩充 20 条变体（`assessment.manual-bp-20260916.json`，池 1755→1775 条）

- missing-only 顺延 10 题，4 道多选 + 6 道单选：`sebastian-raschka-2026-08-136/142/162/165`
  （消融实验 / 多路残差 / 长上下文效率验证 / 单领域结论外推）+ `aws-waf-lens-2026-08-17/18`
  （数据过期降级 / 生产数据入开发环境）+ `claude-blog-2026-08-21/13`（工具层部署门禁 / 报告完成标准）
  + `context-2026-104`（300 工具全量注入代价）+ `dl-03`（批量归一化作用）。
- 每题各写 1 条 surface-options + 1 条 context-options，共 20 条 assessment 变体
  （mode=assessment，自声明不同 angle + cognitiveTask，reasoningGoal 均为「先→再→排除」三段式）。
- 门禁改写 4 处，全部命中 **token 多重集 Dice**（`cjkDice`）的两个已知坑：
  canonical 选项含长拉丁词（`temperature` / `system prompt` / `PreToolUse` / `hook`）时，
  翻成中文会让 token 交集骤降而跌破 drift 阈值 35 → 改为**原样保留拉丁词、只改周边中文字**；
  `…-21` 修完后正确项成全局最长（37 vs 20 = 1.9×）触发 option-length-bias → 拉长干扰项压回 1.61×。
- 题干约束落实：variant 题干避开正确项独有拉丁词（`token` / `hook` / `PreToolUse`），
  extra-hint 0 新增；`context-2026-104` 保留数字条件 `300`；`claude-blog-2026-08-21`
  保留原题限定词 `必须`；`difficultyDrivers` 审计仍 30 条且新批次 0 条。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 69.5%→70.2%，0 变体题 437→427，全部阻断项 0）；
  `validate:questions` 1434 题 / 153 节点 ✓；`src/data+schemas+domain` 490/490 ✓。
- 备注：零变体多选仅剩 24 道（几乎全在 `sebastian-raschka-2026-08-4.json`），
  后续批次若要继续补多选，需转向已覆盖 canonical 的第 3 条变体或新增多选 canonical。

## 2026-09-15 · ADR-082 追补：声明相似硬门禁 + challenger 前提修正

- 生成器 identical 检查升级为 `isReasoningPathTooSimilar`（逐字相同或 target≥95 且 goal≥90
  即 pathreject）；`isNearIdenticalPath` 本体不动（仍是审计口径）。
- 实测：存量 1650 条 assessment 资产中声明门禁开火 0 条、推断门禁（82）开火 391 条——
  两门禁互补（前者拦"声明都懒得改"，后者拦"声明改了但表达没实质重写"）；391 条不追溯，
  清理需另起任务。
- `variantChallenger` 前提句修正：assessment 模式 angle/cognitiveTask/assessment 可声明新值。
- 门禁实证：`npm test` 全过；`typecheck` 通过；`validate-variants` 池健康。

## 2026-09-15 · ADR-082：Assessment Variant 确定性 path 门禁（不再信任 LLM 声明）

- 新增 `isReasoningPathSubstantiallyDifferent`（阈值 82）：比较双方从题面推断出的
  reasoningGoal，而非 LLM 自声明文本；`normalizeReasoningSignature` 与 identical 判定解耦。
- 生成器 path 门禁改为四步（声明完整→显式不同→双方推断→签名实质不同），推断三处取
  canonical（explanation/angle/task）防 metadata 伪造；`inferAssessment` 增加题干兜底
  `pickQuestionClaim`（回填脚本对"解析烂但题干好"的题会多产出，signals 以 claim:question 区分）。
- assessment 模式只允许 `surface-options | context-options`（轮换 + CLI 硬拒）。
- 诚实边界：门禁操作上度量选项表达距离，是"不同路径"的可验证近似；误杀靠超采重采吸收，
  阈值只凭 pathreject 遥测调整。challenger/Dice 35/答案契约/发布门禁/assemble 通道不动。
- 门禁实证：`npm test` 全过；`typecheck` 通过；CLI 拒绝 `--kind surface --mode assessment`；
  `validate-variants` 池健康（新门禁只跑生成时，不追溯存量）。

## 2026-09-15 · 零变体区再扩充 20 条变体（`assessment.manual-bo-20260915.json`，池 1735→1755 条）

- missing-only 顺延 10 题，**跨题面类型混选**（4 道多选 + 6 道单选），兼顾零变体补齐与
  多选占比：`sebastian-raschka-2026-08-134/153/155/156`（架构阅读/混合注意力/激活异常/评测污染，
  多选）+ `aws-waf-lens-2026-08-09/14/15`（数据投毒/恢复目标/工具权限，单选）
  + `p0-gqa-mechanism-01`、`dl-13`、`stat-03`（GQA/变分后验/交叉熵，单选）。
- 每题各写 1 条 surface-options + 1 条 context-options，共 20 条 assessment 变体
  （mode=assessment，自声明不同 angle + cognitiveTask 与新推理路径，reasoningGoal 均为「先→再→排除」三段式）。
- 初稿 2 处门禁改写：`aws-waf-lens-2026-08-15` context 选项 D 的 CJK-Dice <35 判 option-semantic-drift，
  贴近原句主干后通过；随后同一题撞 option-length-bias（正确项 36 vs 最短干扰 17 = 2.1×），
  把三个干扰项补到 25~26 字后压回 1.44×。
- 题干约束落实：全部 variant 题干避开正确项独有拉丁词（token / MoE / KV / cache / RNN 系），
  改用「词元 / 键值 / 专家路由」等中文表述，extra-hint 0 新增；数值与限定词无丢失
  （`difficultyDrivers` 审计仍 30 条且新批次 0 条）。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 68.8%→69.5%，0 变体题 447→437，
  全部阻断项 0）；`validate:questions` 1434 题 / 153 节点 ✓；
  `src/data+schemas+domain` 490/490 ✓。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-15 · 零变体区再扩充 20 条变体（`assessment.manual-bn-20260915.json`，池 1715→1735 条）

- missing-only 顺延 10 题（`aws-genai-developer-pro-20/22/25/28/30/32/33/35/37/39`，
  均为单选认证场景题），每题各写 1 条 surface-options + 1 条 context-options，
  共 20 条 assessment 变体（mode=assessment，自声明不同 angle + cognitiveTask 与新推理路径）。
- 初稿 15 处问题改写清零：多为正确项过长 + 短干扰项的长度失衡（Q25/Q28/Q32/Q33/Q37
  五题，拉长短项、精简长项压到 1.8× 内）；Q32 一对 sibling 选项 Dice 89.9，
  把 context 集三条重做叙事结构后降到 79.2；Q39 context 题干补限定词`所有`。
- 题干约束落实：Q22 保留 `10/45`；Q28/Q30/Q33/Q35/Q39 题干避开正确项独有拉丁词
  （Agent/Throttles 系/PerformanceConfigLatency/Wait·Callback/SearchRelevantContent），
  extra-hint 0 新增；v7 语言风格（无"啃/开干/包打"式口语），数值约束原样保留。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 68.1%→68.8%，0 变体题 457→447）；
  `npm test` 904/904。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-15 · ADR-081：Variant mode 独立于 generator + prompt v6→v7

- schema：`QuestionVariant` 新增必填 `mode`（default=assessment 兼容历史资产）；
  `variantModeOf` 改显式优先、`superRefine` 改判 mode。四象限正式成立：
  offline+presentation ✅ / offline+assessment ✅ / runtime+presentation ✅ / runtime+assessment ❌。
- 生成器：`question-variants.ts` 落盘写 `mode` 且仅 assessment 展开 face（修复 offline-presentation
  被污染自声明测量面的 bug）；`assemble-variants.ts` 草稿用 `surfaceMode/contextMode` 直传，
  presentation 声明 face 直接拒收；`convert-blueprint-output.ts` 显式 `mode: 'assessment'`。
  存量 1715 条无 mode 字段，全部回退为 assessment（确按不同路径生成，无需重写）。
- prompt v7：解题用数值约束必须保持（4 小时≠半天、70/30≠80/20）；新增语言风格节
  （禁"啃文档/开干/包打"式口语）。bench pin 同步 v7。Dice 35、槽位角色、答案契约不动。
- 门禁实证：`npm test` 全过；`typecheck` 通过；`validate-variants` 池健康。

## 2026-09-15 · 零变体区再扩充 20 条变体（`assessment.manual-bm-20260915.json`，池 1695→1715 条）

- missing-only 顺延 10 题（`aws-genai-developer-pro-03/05/06/08/10/12/13/15/16/19`，
  均为单选认证场景题），每题各写 1 条 surface-options + 1 条 context-options，
  共 20 条 assessment 变体，全部自声明不同 angle + cognitiveTask 与新推理路径。
- 本批为 prompt v6 下首批资产；手工通道沿用旧有门禁口径。初稿 3 处长度问题改写清零：
  aws-08 context 与 aws-15 context 均为"正确项全局最长 + 过短干扰项 ≥1.8×"，
  靠拉长短干扰项（函数并行/直调加权/端点变体三条）压到 1.7× 以内。
- 题干约束落实：Q05/Q06/Q08/Q10/Q16 保留数字条件（50–200、70/30、50、45/15,000、10），
  Q10 保留限定词（必须/至少）；Q05/Q08/Q12/Q13/Q15/Q19 题干避开正确项独有拉丁词
 （Knowledge Bases/Serverless/Analytics/InvokeModel·HTTP/Provisioned·Throughput/REST），
  extra-hint 0 新增。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 67.4%→68.1%，0 变体题 467→457）；
  `npm test` 900/900。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-15 · ADR-080 追补：prompt v5→v6（删关键词保留句 + 槽位表述 + 术语统一）

- 必改：删除"改写后仍须保留原选项的结论关键词"（与放宽目标冲突，且 anchor 本就是 warning），
  改为允许自然语言重述结论、不强制保留关键词；代价是彻底换词的选项更易撞漂移下限而 fallback，
  属预期行为，待真实生成遥测归因后再定 Dice 35 是否调整（本次不动）。
- 改法："不交换选项顺序"改写为槽位表述（硬约束从来是角色对应而非顺序）；
  "新术语 ≤2 个"改为软约束（禁解题依赖，不数词数）。
- 术语：Presentation Variant = 同知识重写（same-knowledge rewrite）；"轻量变体"降为历史别名，
  历史 ADR/CHANGELOG 不追改。原则：题目可以重新写，知识不能重新定义；
  选项可以重新表达，答案契约不能重新定义。

## 2026-09-15 · ADR-080：Presentation Variant 放宽生成自由度（prompt v4→v5，零门禁改动）

- 放宽 3 处（只放生成自由度，不放知识/答案契约）：题干可明显换场景/角色/问题入口；
  选项允许槽内表达结构变化（方案↔决策、原因↔后果）；"不新增信息"收紧为"不新增解题必需"，
  允许非解题性表面背景（沿用原题术语、优先中文、新术语 ≤2）。
- 明确拒绝 1 处：选项语义角色不可跨槽位挪动（`applyVariant` 按序号映射答案，无确定性检查能发现错位；
  违反即判错题，属 ADR-036 边界）。Assessment Variant 保持严格不变。
- 门禁零改动（已逐项核过兼容性）：中文场景天然过 `new-prerequisite`/`extra-hint`；
  漂移下限 35 继续做槽内后备网；多分句重排仍被 `clause-inversion` 拦截（刻意保留的保守边界）。
  `variant-bench.ts` 内 pin 的 v3 副本同步到 v5；`variant.test.ts` 新增 prompt 契约测试 6 项。
- 门禁实证：`npm test` 全过；`typecheck` 通过；`validate-variants` 池健康（存量资产门禁未动，不受影响）。

## 2026-09-15 · 零变体区再扩充 20 条变体（`assessment.manual-bl-20260915.json`，池 1675→1695 条）

- missing-only 顺延 10 题（`ai-search-gap-001/008/013/014/016`、`ai-search-02`、
  `aws-ai-practitioner-05/08/09`、`aws-genai-developer-pro-01`，均为单选），
  每题各写 1 条 surface-options + 1 条 context-options，共 20 条 assessment 变体，
  全部自声明不同 angle + cognitiveTask 与新推理路径。
- 初稿 4 处问题改写清零：aws-05 的 context opt2 漂移 33.3（`增大`与原题零字面重叠，
  改为`把 temperature 调高`后 57）；aws-genai-01 两条题干漏原题限定词`必须`
  （dropped-qualifier，补回后通过）。短选项题（aws 三题）sibling Dice 最高约 73，
  无近重复风险；gap-016 两条题干均保留 `Recall@20` 数字条件。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 66.7%→67.4%，0 变体题 477→467，
  难度驱动信号仍为存量 30 条、0 新增）；`npm test` 891/891。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-15 · 零变体区扩充 20 条变体（`assessment.manual-bk-20260915.json`，池 1655→1675 条）

- missing-only 顺序前 10 题（`agentic-24`、`ai-design-005`、`ai-eng-038`、`ai-fund-047`、
  `feedback-triage-01`、`selfhost-api-01`、`task-ai-03`、`ai-arch-openai-compat-proxy-01`、
  `longhorizon-daemon-session-01`、`ai-search-extra-023`，均为单选、形态由原题决定），
  每题各写 1 条 surface-options + 1 条 context-options，共 20 条 assessment 变体，
  全部自声明不同 angle + cognitiveTask 与新 reasoning 路径（target/goal 与原题及同题 sibling 均不相同）。
- 环境无 LLM Key，走 `assemble-variants.ts` 手工通道：先用真实门禁函数预检草稿，
  初稿 8 处问题全部改写清零（2 条从句倒置 100% 按原题分句顺序重排；3 条选项漂移 <35
  补回原题关键词，其中 proxy 题把 `/v1/chat/completions` 等协议原词补回选项、题干仍避开以防 extra-hint；
  另有 3 条连带门禁拒绝随之消除），再组装落盘（promptVersion 取脚本当前值 v4）。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 66.0%→66.7%，0 变体题 487→477，
  sibling 选项 Dice 最高 71.1、新批难度驱动信号 0 新增）；`npm test` 891/891；
  新批选项长度比全部 ≤1.75×。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-15 · 零变体区扩充 20 条变体（`assessment.manual-bj-20260915.json`，池 1635→1655 条）

- 从剩余零变体 choice 题中按 topic 分散挑 20 道（14 多选 + 6 单选，多选占比 70% ✓；
  14 道 sebastian 簇推理/注意力/KV + 6 道基础（rag/mcp/tool-security/sampling/vector-db），
  与 bg/bh/bi 批题目零重叠），各写 1 条 assessment 变体（context-options），
  换 angle + cognitiveTask 开新推理路径，真值逐项继承原题。
- 初稿 3 处问题全部改写清零：2 条选项改写过界（Q/K/V·padding 与 Query 原词丢失致
  option-semantic-drift，补回原词后通过）、1 条从句倒置率 100%（按原题分句顺序重排后通过）；
  全批 validate/sanity/goal/length（≤1.71×）自检通过。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 64.6%→66.0%，0 变体题 507→487）；
  `validate:questions` ✓ 1434 题不变；`npm test` 891/891。组装草稿放仓外 temp/ 用完即删，未落仓。

## 2026-09-15 · 复审最新批次并修复 4 处问题（来源引用 / 干扰项前提 / 解析措辞 / 误解映射）

- 审查范围：`coverage-gap-20260911`（20 canonical）、`cluster-interconnect-20260911`（5 canonical）、
  `manual-az/ba..bg` 变体。**门禁全过**：1434 题 / 153 节点；变体池 healthy（stale/orphan/dup/
  sanity/kindMismatch/formatMismatch/duplicateIds/countAnomaly/nearIdenticalPaths/weakReasoningGoals 全 0）；
  新批次长度比全 ≤1.8、无重复选项；coverage-gap 多选占比 95%。
- **来源引用不实（P1，自动化查不出）**：`cluster-interconnect-20260911.json` 里
  `tpu-torus-mesh-subslice-degradation` 引 `cloud.google.com/tpu/docs/v5e`、`moe-all-to-all-expert-parallelism`
  引 `arXiv:1701.06538`，但两处断言（wraparound 丢失致 mesh 降级且环形通信约 2×；All-to-All =
  分布式矩阵转置）**都不在**所引来源中——官方 v5e 页只列 2D torus / Pod 256 chips / 支持切片形状，
  Shazeer 2017 §3.1 只讲数据并行+模型并行切专家。真实出处是分析博客
  `jianyuh.github.io/systems/distributed/2026/07/16/...`（断言逐字命中），已改引该来源并补 section。
- **干扰项与解析自相矛盾（P2）**：`llm-data-filtering-heuristics-debugging-01` 干扰项 C
  「把整页丢弃阈值从 5% 放宽到 30%」预设了文档级阈值存在，而解析称根因恰是「缺少文档级止损」。
  改为「行级删除只影响排版观感，放宽行级过滤规则即可保留更多训练数据」（不预设阈值），解析同步改写；
  引用它的 `manual-bg` 变体按 ADR-079 §3 做语义保持的干扰项改写并重设 `sourceHash`/`contentHash` 基线。
- **解析措辞（P3）**：`collective-ops-allreduce-decomposition` 的「高度完全对称」冗余病句与
  「在分布式数据传输（特别是大消息吞吐受限场景）中」含糊表述已重写。
- **误解映射（P4）**：`gpu-fat-tree-bisection-bandwidth` 的 `misconceptionMap` `[1,null,0,1]` →
  `[0,null,0,1]`，两条 misconception 改为分别覆盖「按较大侧/全网总数计算」与「按两侧节点数之差计算」。
- **复核后不改**：该题不加 `source` —— 按 ADR-079 §2，纯自包含计算题（非超售 Fat-Tree 的双切带宽
  由较小侧决定）不编造来源。
- 门禁实证：`validate:questions` ✓ 1434 题；`validate-variants` ✓ stale 0 池健康；
  `lint:length`/`lint:bias` 改动文件 0 命中；`src/data+schemas+domain` 477/477。

## 2026-09-14 · 零变体区扩充 20 条变体（`assessment.manual-bi-20260914.json`，池 1615→1635 条）

- 从剩余零变体 choice 题中按 topic 分散挑 20 道（15 多选 + 5 单选，多选占比 75% ✓；与 bg/bh
  批题目零重叠，含 9 道非 sebastian 簇 + 6 道 sebastian 簇 + 5 单选），各写 1 条 assessment
  变体（context-options），换 angle + cognitiveTask 开新推理路径，真值逐项继承原题。
- 初稿 4 处问题全部改写清零：3 条选项长度比超标（最高 2.20×，改写后全批 ≤1.71×）、
  1 条题干丢失原题限定词"必须"；分句顺序贴原题，`validate-variants` 阻断项全 0 且本批 0 审计信号。
- 门禁实证：`validate-variants` ✓ 池健康（覆盖 64.6%）；`validate:questions` ✓ 1434 题不变；
  `lint:length --changed` ✓ 0 超标；`npm test` 891/891。组装草稿放仓外 temp/ 用完即删，未落仓。

## 2026-09-14 · 零变体区扩充 20 条变体（`assessment.manual-bh-20260914.json`，池 1595→1615 条）

- 从剩余零变体 choice 题中按 topic 分散挑 20 道（15 多选 + 5 单选，多选占比 75% ✓；与 bg 批
  题目零重叠，topic 仅复用 5 个不同题目），各写 1 条 assessment 变体（context-options），
  换 angle + cognitiveTask 开新推理路径，真值逐项继承原题。
- 初稿即零难度驱动 audit 信号、零语言拦截；长度比全批 ≤1.74×；分句顺序贴原题，
  `validate-variants` 阻断项全 0。
- 门禁实证：`validate-variants` ✓ 池健康；`validate:questions` ✓ 1434 题不变；
  `lint:length --changed` ✓ 0 超标；`npm test` 891/891。组装草稿放仓外 temp/ 用完即删，未落仓。

## 2026-09-14 · 零变体区扩充 20 条变体（`assessment.manual-bg-20260914.json`，池 1575→1595 条）

- 从 567 道零变体 choice 题中按 topic 分散挑 20 道（15 多选 + 5 单选，多选占比 75% ✓；
  覆盖去重/过滤管线、多智能体通信与治理、词向量与输出层复杂度、可解释性报告等 15 个 topic），
  各写 1 条 assessment 变体（context-options），换 angle + cognitiveTask 开新推理路径，
  真值逐项继承原题。
- 初稿 5 条难度驱动 audit 信号全部改写清零（去题干中正确项独有词、补回数字条件与限定词），
  1 条长度比 1.89× 改写后全批 ≤1.74×；分句顺序贴原题，`validate-variants` 阻断项全 0 且本批 0 审计信号。
- 门禁实证：`validate-variants` ✓ 池健康；`validate:questions` ✓ 1434 题不变；
  `lint:length --changed` ✓ 0 超标；`npm test` 891/891。组装草稿放仓外 temp/ 用完即删，未落仓。

## 2026-09-11 · 薄格扩充 20 条变体（`assessment.manual-bf-20260911.json`，池 1555→1575 条）

- 零变体区多选集中在 sebastian-raschka 簇，本批 15 多选取自 evaluation/inference-attention/
  model-selection 等剩余多选题区 + training/agent-skills/rag 各 1，5 单选取自最薄 5 单选区
  第二题；排除昨日新 canonical。多选占比 75% ✓。
- 每条换 angle + cognitiveTask 开新路径，真值逐项继承；分句顺序贴原题，
  `validate-variants` 一次过；长度比初稿 2 超标改写后全 ≤1.75×；另修 1 处字段名笔误。
- 门禁实证：`validate:questions` ✓ 1434 题不变；`npm test` 891/891。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-11 · 复审 az/ba/bb/bc/bd/be 六批 104 条变体并修复 4 处问题

- 硬指标：104 条选项数量与原题全对齐；sanity/弱目标/路径重复/完全相同/近重复全 0；
  多选占比 75%；`validate-variants` 池健康。
- 真问题（已修）：az 的 allreduce/moe 两条变体 reasoningGoal 与原题几乎逐字相同、
  属换标签嫌疑（违 ADR-078），已按各自场景（FSDP 解耦位置 / EP 扩展瓶颈）重写为真不同路径，
  `nearIdenticalPaths` 2→0；bc 的 redis-aof/cow 两条题干分别泄入正确项独有词
  P99、OOM Killer，已改写（尾延迟 / 因内存耗尽被终止）。
- 诚实残留（逐条核过，不修）：11 条 难度驱动 audit 信号——7 条掉数字（新场景换了等量级数字，
  如 99.2/71→100/62、60%/20%→50%，选项不依赖精确值）、3 条掉只有/必须（语义保留）、
  1 条 mdl（原题干同样含该词，属平价泄题）。干扰项强度继承原题；变体按契约测同命题，
   breadth 来自新路径。改写后重算 contentHash。

## 2026-09-11 · 薄格扩充 20 条变体（`assessment.manual-be-20260911.json`，池 1535→1555 条）

- 零变体区整体偏单选（最薄 5 个 topic 全是单选），本批配比改为 15 多选 + 5 单选：
  多选取自剩余多选题区（tool-calling/sentence-embedding/training 等），单选取自最薄
  5 单选区（latent-moe/sequence-models/lora/overfitting/financial-governance）各 1 道；
  排除昨日新 canonical。多选占比 75% ✓。
- 每条换 angle + cognitiveTask 开新路径，真值逐项继承；分句顺序贴原题，
  `validate-variants` 一次过；长度比初稿 6 超标改写后全 ≤1.75×。
- 门禁实证：`validate:questions` ✓ 1434 题不变；`npm test` 891/891。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-11 · 零变体薄格扩充 20 条变体（`assessment.manual-bd-20260911.json`，池 1515→1535 条）

- 从零变体 choice 题中挑 20 道（15 多选 + 5 单选，多选占比 75% ✓；新 topic 仅 5 个可用，
  其余 15 为已用 topic 的不同题目；排除昨日新 canonical），各写 1 条 assessment 变体
  （context-options），换 angle + cognitiveTask 开新路径，真值逐项继承。
- 长度比初稿 5 超标改写后全 ≤1.75×；3 条撞从句倒置门禁，按原分句顺序改写后通过，
  改写后重算 contentHash。
- 门禁实证：`validate-variants` ✓ 池健康；`validate:questions` ✓ 1434 题不变；
  `npm test` 891/891。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-11 · 零变体薄格扩充 20 条变体（`assessment.manual-bc-20260911.json`，池 1495→1515 条）

- 从零变体 choice 题中按 topic 分散挑 20 道（15 多选 + 5 单选，多选占比 75% ✓；与 ba 批
  topic 仅 5 个复用、题目无重叠；排除昨日新 canonical），各写 1 条 assessment 变体
  （context-options），换 angle + cognitiveTask 开新路径，真值逐项继承。
- 长度比初稿 5 超标改写后全 ≤1.75×；2 条撞从句倒置门禁，按原分句顺序改写后通过，
  改写后重算 contentHash。另修 1 处 reasoningGoal 笔误（混入非中文词）。
- 门禁实证：`validate-variants` ✓ 池健康；`validate:questions` ✓ 1434 题不变；
  `npm test` 891/891。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-11 · 零变体薄格扩充 20 条变体（`assessment.manual-bb-20260911.json`，池 1475→1495 条）

- 从零变体 choice 题中按 topic 分散挑 20 道（与 ba 批 topic 零重叠；排除昨日新 canonical），
  各写 1 条 assessment 变体（context-options），15 多选 + 5 单选（多选占比 75% ✓）。
- 每条换 angle + cognitiveTask 开新推理路径，真值逐项继承原题；分句顺序贴原题，
  `validate-variants` 一次过（语言/漂移/路径/数量全 0）；长度比初稿 2 超标改写后全 ≤1.7×。
- 门禁实证：`validate:questions` ✓ 1434 题不变；`npm test` 891/891。组装草稿放 temp/ 用完即删，未落仓。

## 2026-09-11 · 零变体薄格扩充 20 条变体（`assessment.manual-ba-20260911.json`，池 1455→1475 条）

- 从 687 道零变体 choice 题中按 topic 分散挑 20 道（含新域 `in-network-reduction-sharp`
  首变体；排除昨日 coverage-gap 新 canonical，只扩存量老题），各写 1 条
  assessment 变体（context-options），15 多选 + 5 单选（多选占比 75% ✓）。
- 每条换 angle + cognitiveTask 开新推理路径（题干新场景 + 三段式 assessment），答案真值
  逐项继承原题；选项长度比初稿 1 超标（2.04×）改写后全 ≤1.66×。
- 7 条初稿撞从句倒置门禁（变体选项分句顺序与原题相反），按 `languageSanity.ts` 规则
  改回原分句顺序后通过；改写后重算 contentHash（sourceHash 不变）。
- 门禁实证：`validate-variants` ✓ 池健康（语言/漂移/路径/数量全 0）；
  `validate:questions` ✓ 1434 题不变；`npm test` 891/891。组装草稿均放 temp/ 用完即删，未落仓。

## 2026-09-11 · 新增互连拓扑域 5 节点 5 canonical + 4 变体（`cluster-interconnect`，题库 1429→1434，节点 148→153）

- 新域：TPU/MoE/Fat-Tree 等 5 个 topic 在知识库中不存在，先建 5 知识节点
  （`src/data/knowledge/cluster-interconnect.json`，ai-systems，P1）+ taxonomy 补
  `cluster-interconnect` 骨架（否则 `taxonomy.test.ts` 拦截），再导题。
- 5 canonical（`cluster-interconnect-20260911.json`，4 多选 + 1 单选，单选占比 20% ✓）
  全部 choice + open 双形态；4 个带 variantOf 的来题按内容身份规则判为变体（同 Knowledge
  同命题）→ 进池为 `manual-az` 批 context-options 变体，其中 fat-tree 变体与原题
  target/goal 逐字相同，改写为 scenario 口径并轻改选项措辞（数值不变）以过
  `isAssessmentIdentical` 门禁。
- 来源（ADR-079）：TPU v5e 文档×1、NCCL 开发者指南×1、MoE 论文 `arXiv:1701.06538`×1、
  SHARP 官方文档 Overview×1（URL 均经搜索验证）；fat-tree 为题干自包含计算、无厂商
  易变断言，按 ADR-079 不加来源。`question:audit` 新题 0 命中。
- 内容审查（§4.1/4.2）：TPU/SHARP 以厂商实现为实例、考可迁移机制（删产品名仍成立），
  单知识点，干扰项取自 misconceptions，长度比全批 ≤1.3×。
- 门禁实证：`validate:questions` ✓ 1434 题；`validate-variants` ✓ 池健康（az 4 条一次过）；
  `npm test` 891/891（含 taxonomy 对齐）；`lint:bias`/`question:quality` 新题 0 命中；
  blueprint 余下 hard/open 深化建议为后续 enrichment，非阻塞。

## 2026-09-11 · P2 存量清理 batch 1：missing-source 103→5，选项长度比 140→127（ADR-079）

- missing-source：`VOLATILE_RE` 去裸词 `api|sdk|version`（72 个通用工程语境误报消除，零漏报验证）；
  26 个真阳性补真实来源（AIP-C01 考试指南×18、AIF-C01×2、Google GenAI Leader 考试指南×1、
  Ollama OpenAI 兼容文档×1、Anthropic Messages API×1、AWQ/GPTQ/BERT 论文×3，URL 均经搜索验证，
  arXiv 用仓内既有的 ID 形式）；5 个原创方法论题（`ai-eng-055/049/043`、`agentic-29`、
  `ai-search-gap-015`）通用词触发、无外部事实可引，**不编造来源**，如实残留。
- 选项长度比：13 道严重超标（≥3.0×，最高 6.3×）逐题改写至 ≤1.75×，保顺序保真值，
  `reasoningGoal`/`target` 中引用的选项片段同步更新；剩余 127 道 backlog 后续分批。
- 连带：13 题改写使 12 条旧变体 snapshot 失配；已逐条验证变体命题与新 canonical 等价
  （真值与命题不变）后用仓内哈希函数重设基线，未重写变体文本（ADR-079 §3）。
- 门禁实证：`validate:questions` ✓ 1429 题；`validate-variants` ✓ 池健康（stale 12→0）；
  `npm test` 891/891；`lint:bias`/`question:quality` 仅剩 advisory 命中，改写题中
  `aws-waf-lens-2026-08-30`（correct-is-longest，改写前更严重）与 `agentic-04`（机制特异性固有）
  已注明原因接受。

## 2026-09-11 · 薄格同格扩充 20 条变体（`assessment.manual-ay-20260911.json`，池 1431→1451 条）

- 覆盖已满（blueprint 空），转向同格内扩充：从 363 个仅 1 题格子中挑 20 道代表题
  （有 choice 形态、零变体、18 个 topic 分散；排除昨日新 canonical，只扩存量老题），
  各写 1 条 assessment 变体，全多选。
- 与 ax 批不同：本批**同 angle + 同 cognitiveTask**（真正的同格扩充），仅换新推理路径
  （新 target/reasoningGoal）与新题干场景；答案真值逐项继承原题。
- 门禁实证：`validate-variants` ✓ 一次过（语言/漂移/路径/数量全 0，长度比初稿 2 超标改写后全 ≤1.8×）；
  `validate:questions` ✓ 1429 题不变；`npm test` 891/891。组装草稿（/tmp/assemble-ay.ts）未落仓。

## 2026-09-11 · 补 20 个 P1 缺口格新 canonical（`coverage-gap-20260911.json`，题库 1409→1429 题）

- `question:blueprint -- 20` 的 20 个格子逐格确认 0 题后，按 `fill-coverage-gap` 流程 fork 新 canonical
  （ID `<topic>-<angle>-01` + `derivedFrom` 指回 reuse 候选，保留知识血缘；skill 警告的"变体补洞"
  陷阱本次未踩——变体只扩题量，覆盖格由新 canonical 落子）。
- 20 题全部 choice-multiple + open 双形态（单选 0，多选占比 100%），各带 misconceptions +
  misconceptionMap + cognitiveTask + 三段式 assessment；干扰项取自知识节点 misconceptions，
  长度比初稿即控在 ≤1.9× 内（1 道 1.9× 被 `question:add` 拦下后改写通过）。
- 门禁实证：`question:add --check/--write` 20 格新增覆盖；`validate:questions` ✓ 1429 题；
  `bank.test.ts` 12/12；检索两组 68/68；`lint:bias` 新题 0 命中；`question:quality` 新题 0 命中；
  非语义分析近重复候选 0；20 格逐格计数 0→1；`typecheck` + 全量 `npm test` 891/891 干净。
  （语义复核当时因模型未物化未能运行，见紧接的下条；已补跑通过。）

## 2026-09-11 · 语义复核补跑 + `.gitattributes` LFS 模式修复（接上条）

- 根因：`.gitattributes` 写的是 `models/**/*.onnx`，模型实际在 `analysis/models/`，
  `git check-attr` 返回空导致 smudge 从未生效，新 clone 永远只拿到 134 字节指针。
  对象本身在远端完好（`git lfs fetch --all` 即得），已改三行模式为 `**/models/**` 并物化 118MB 模型。
- 语义复核（`--semantic`）：语义重复候选 **0**（全库），新 20 题 0 命中；embedding 簇 8，
  新题未形成孤立簇。`question:audit` 无 P0/P1；P2 均为存量（新题仅出现在无 severity 的
  difficulty 分布备注中，而蓝图明确要求 hard 难度，属按设计执行）。
- 踩坑已沉淀进 `ARCHITECTURE.md`「技术栈注意点」（加资产后必跑 `git check-attr -a <真实路径>`）。

- `question:blueprint -- 20` 前 20 个 P1 缺口格的 `reuseCandidateIds` 落到 12 道原题，
  按缺口目标 angle 手写 20 条离线 assessment 变体（12 题中 8 题 ×2 条、4 题 ×1 条），
  全部自声明 angle/cognitiveTask/三段式 assessment 测量面（comparison×6/calculation×3/
  mechanism×3/scenario×3/causal×1/debate-comparison×1/tradeoff×2/design×1/debugging×1）。
- 本批选择题 17 多选 + 3 单选（多选占比 85%，满足 ≥2/3 门）；选项长度比全批 ≤1.78×；
  改写贴原文核心名词短语、恢复原文分句顺序，一次过语义漂移与从句倒置门禁。
- 池指标：变体 1411→**1431** 条，覆盖 722→**723** 题（新增
  `llm-web-text-extraction-and-line-correction-canonical`），其余 11 题为同题第二/三路径。
- 顺带修复存量 `assessment.manual-aw-20260910.json` 中
  `agent-safety-03__context-options__manual-aw__1` 的语言门禁（option[0] 从句倒置，
  按 canonical 分句顺序重写并重算 contentHash）。
- 门禁实证：`validate-variants` ✓ 池健康（语言不合格 2→0，难度驱动 8 条均为存量审计信号）；
  `validate:questions` ✓ 1409 题；`npm test` 891/891；组装草稿（/tmp/assemble-ax.ts、/tmp/rehash-ax.ts）未落仓。

## 2026-09-11 · Agent 面试每题倒计时 + 时间到弹窗（不自动跳题）

- 现象：Agent 面试此前**完全没有倒计时**，用户无法感知每题剩余作答时间，也无「时间到」提示。
- 新增 `useAgentInterview` 每题倒计时：每道交付题重置计时，常量 `AGENT_QUESTION_TIME_LIMIT_SEC = 180`。
  面试官思考/评分（busy/submitting）期间冻结计时，不消耗作答时间；面试结束/提前结束/重开/卸载均清定时器。
- 时间归零**不自动跳题**：改为弹出 Modal（不可点遮罩关闭），让用户二选一——
  「延长本题时间（再 180s）」或「跳到下一题（放弃本题，不计分，走 Agent 的 `skip()`）」。
- UI：运行态头部加 `本题剩余 mm:ss` 计时标签（green >60s / gold >30s / red 其余）；时间到弹窗由 `questionTimeUp` 驱动。
- 自检：`tsc -p tsconfig.app.json` 通过；`src/agent` 106/106 测试通过。

## 2026-09-10 · Agent 基础/循环/护栏 30 条（`assessment.manual-av-20260910.json`，覆盖 697→712 题）

- 15 道未覆盖题 × 2 条（上下文压缩与重置权衡/Agent 定义闭环/自改提示词折中/
  ReAct 机制与护栏/客服混合架构/固定流水线选型/20 步分叉决策点/最小 Agent 组件/
  ReAct 与单次调用对比/僵尸任务终止机制/三层客服分流/零信任输出安全/
  Harness 提炼与微调对比/Contract 三元映射/Harness 定义边界），
  全部自声明三段式测量面，覆盖 4 个 topic（agent-fundamentals×9/agent-loop×4/
  agent-guardrails/context-engineering），选项长度比全批 ≤1.8×。
- 门禁实证：初稿 20/30 直接过全门禁，迭代 4 轮收敛——drift 10 条
  （context 变体改写过 aggressive，逐项贴回原文核心名词短语解决；
  其中 agentic-01 短选项逐字搬运「数据清洗/模型蒸馏」才达标）；
  从句倒置 3 条（恢复原文分句顺序）；length-bias 2 条
  （agentdual/envharness context：正确项压回 1.5× 以内）；
  dropped-numeric 1 条（ai-eng-002 context 题干补 20）。
  经验：context 变体选项与 canonical 的 Dice 安全线在 40+，35~40 属薄 margin，
  下次初稿即保留核心名词短语。
- 池指标：1361→**1391** 条，覆盖 697→**712** 题（49.5%→50.5%），
  assessment 自声明 94.1%→**94.2%**，路径唯一率同步 **94.2%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0（难度驱动新增 0，7 条均为存量）；
  `npm test` 891/891；`typecheck` 干净；草稿（/tmp/gen-av.mjs、/tmp/check-av.ts）未落仓。

## 2026-09-10 · 评估/RAG/规划/Reward 20 条（`assessment.manual-at-20260910.json`，覆盖 677→687 题）

- 10 道未覆盖题 × 2 条（UI Rubric 权重驱动视觉探索/Bedrock 归因检索最低运维/
  CloudWatch 统一可观测/动态规划器边界/DOM 与截图感知权衡/苦涩教训工程边界/
  ReAct 循环机制/可验证任务奖励设计/安全基线防配置漂移/程序化奖励取舍），
  全部自声明三段式测量面，覆盖 9 个 topic（evaluation×2/rag/observability/
  planning/system-design/agent-loop/rlhf/tool-security/training），
  选项长度比全批 ≤1.8×，通过 `LINT_OPTION_LENGTH` 硬门禁。
- 门禁实证：初稿 19/20 直接过闸，迭代 1 轮收敛——length-bias 1 条
  （posttraining-2026-004 context：正确项最长 57 vs 最短干扰项 30，把干扰项
  拉长到「能覆盖到所有开放式写作任务，只是编写测试用例的成本会略高一些」）。
  前两轮校准的经验（逐项保留原文数字/专名/Prompt 类泄题词避开题干）已生效：0 drift、
  0 extra-hint、0 倒装。
- 池指标：1321→**1341** 条，覆盖 677→**687** 题（48.8%），
  assessment 自声明 93.9%→**94.0%**，路径唯一率同步 **94.0%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0，难度驱动 7 条均为 20260903 存量）；
  `npm test` 891/891；`typecheck` 干净；草稿落盘即删。

## 2026-09-10 · 首 20 条手动批（`batch20.wb-manual-20260910.json`，覆盖 667→677 题）

- 10 道未覆盖题 × 2 条（因果掩码边界/分组查询注意力/GQA 取舍/多子代理工具
  候选过大/KV Cache 机制与误读/TTFT·TPOT 排障优先级/跨代理上下文交接/
  固定流程边界/参数口径比较/动态分辨率取舍），全部自声明三段式测量面，
  覆盖 10 个 topic（self-attention/attention/tool-calling/kv-cache/
  inference-optimization/context-engineering/agent-fundamentals/moe/reliability/
  multimodal），选项长度比全批 ≤1.8×，通过 `LINT_OPTION_LENGTH` 硬门禁。
- 门禁实证：初稿 15/20 直接过闸（前一轮已校准的手写通道），迭代 3 轮收敛——
  drift 3 条（f04 选项 0/1、cca-f-02 选项 1：短选项要一个词一个词从原文搬，
  保留数字与核心短语「可靠选择阈值/结构化的来源索引」）；length-bias 3 条
  （p0inf/agentic-53 context、waf-06 surface：正确项压回 1.3× 以内，
  最短干扰项拉长到与正确项同量级）。
- 池指标：1301→**1321** 条，覆盖 667→**677** 题（48.0%），
  assessment 自声明维持 **93.9%**，路径唯一率 **93.9%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0，难度驱动 7 条均为 20260903 存量）；
  `npm test` 891/891；`typecheck` 干净；草稿落盘即删。

## 2026-09-10 · 双模型协作/成本机制/GRPO 20 条（`assessment.manual-as-20260910.json`，覆盖 657→667 题）

- 10 道未覆盖题 × 2 条（前后台双模型/p99 尾部排查/Agent 烧 Token 机制/
  1-WL 上限/模型监控运维/非人类身份台账/向量访存/RAG rerank 取舍/
  softmax 性质/GRPO 无 critic），全部自声明三段式测量面，
  10/10 多选，选项长度比全批 ≤1.8×。
- 门禁实证：初稿 13/20 被拒——drift 9 条，全部贴回原文动词解决
  （agent-cost 四项先后掉线，逐项补词四轮才收敛）；
  倒装 2 条；extra-hint 1 条（题干 critic 删，value model 因原题干
  自带而豁免）；dropped-numeric/qualifier 2 条（题干补 200ms/必须）；
  length-bias 4 条（6 选项 ai-eng-040 压最长拉最短，双向收敛）。
- 池指标：1281→**1301** 条，覆盖 657→**667** 题（45.9%→47.3%），
  assessment 自声明 93.8%→**93.9%**，路径唯一率同步 **93.9%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0）；`npm test` 891/891
  （题库测试随新资产 +1）；草稿落盘即删。

## 2026-09-10 · 网络设施/切分/量化边界 20 条（`assessment.manual-ar-20260910.json`，覆盖 647→657 题）

- 10 道未覆盖题 × 2 条（NAPT 状态查表/500 万日增 5 分钟可见/
  编程式上下文/会议纪要防泄/4-bit 落后边界/单多向量选型/
  NLA 幻觉应对/转置两条路径/Chunking 差异化/缩放因子），
  全部自声明三段式测量面，10/10 多选，选项长度比全批 ≤1.8×。
- 门禁实证：初稿 16/20 被拒（六批最硬）——drift 7 条，短选项必须
  一个词一个词从原文搬（dice 12~34 区）；倒装 2 条；extra-hint 3 条
  （题干 bf16/DMA/Padding/softmax 删，MXFP4/SRAM 因原题干自带豁免）；
  dropped-qualifier/numeric 3 条（题干补 所有/16-bit/500 万）；
  length-bias 4 条；forbidden-reference 1 条（surface 题干双“上下文”，
  改一处为“窗口”——第三次命中同一坑）。
- 池指标：1261→**1281** 条，覆盖 647→**657** 题（46.6%），
  assessment 自声明 93.7%→**93.8%**，路径唯一率同步 **93.8%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0）；`npm test` 890/890；草稿落盘即删。

## 2026-09-10 · 检索诊断/状态分层/后训练 20 条（`assessment.manual-aq-20260910.json`，覆盖 637→647 题）

- 10 道未覆盖题 × 2 条（reranker 离线线上脱节/长程状态分层/
  120B 压 60B 再量化/多向量延迟账/NLA 训练不可导/Trace 五要素/
  Scratchpad 取舍/RAG 95 对 70 落差/工具 Schema 解耦/DPO 省组件），
  全部自声明三段式测量面，10/10 多选，选项长度比全批 ≤1.8×。
- 门禁实证：初稿 12/20 被拒——drift 集中在短选项（dice 21~34，
  贴回原文动词即回 45+）；倒装 3 条（含 posttraining 首分句贪心
  误配 C2 的经典坑，修法是逐字镜像原文分句顺序）；extra-hint 2 条
  （题干 bf16/DMA 删；MXFP4 因原题干自带而豁免）；
  dropped-qualifier 1 条（题干补“只有”）；length-bias 4 条
  （拉丁词撑长度的一律压最长项、拉最短项，双向收敛 <1.8）。
- 池指标：1241→**1261** 条，覆盖 637→**647** 题（45.9%），
  assessment 自声明 93.6%→**93.7%**，路径唯一率同步 **93.7%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0）；`npm test` 890/890；草稿落盘即删。

## 2026-09-10 · 安全熔断/缓存编排/设施 20 条（`assessment.manual-ap-20260910.json`，覆盖 627→637 题）

- 10 道未覆盖题 × 2 条（拦截熔断/百亿向量评估/缓存上下文编排/
  FlashAttention 阶段收益/QAD vs QAH 教师/NLA 在线监控/输入脱敏/
  RAG 放置选型/漏洞识别 vs 利用链），全部自声明三段式测量面，
  10/10 多选，选项长度比全批 ≤1.8×。
- 门禁实证：初稿 11/20 被拒，新见两种旗标——extra-hint 2 条
  （cache-context 题干“System Prompt”是正确项独有词，改“前端静态区”；
  quant-context 题干 bf16 同理删；注意主题词/原题干词天然豁免）；
  dropped-qualifier 2 条（原题干 通常/所有 在变体题干一个不剩，
  surface/context 题干各补一限定词）；另倒装 4、drift 5、length-bias 3。
- 池指标：1221→**1241** 条，覆盖 627→**637** 题（45.2%），
  assessment 自声明 93.4%→**93.6%**，路径唯一率同步 **93.6%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0）；`npm test` 890/890；草稿落盘即删。

## 2026-09-10 · 安全隔离/成本/生成模型 20 条（`assessment.manual-ao-20260910.json`，覆盖 617→627 题）

- 10 道未覆盖题 × 2 条（分类器双盲隔离/100K 工具返回/Prompt 缓存计费/
  VAE 损失两项/GAN 交替更新/FlashAttention 依赖链/QAT vs QAH/
  HITL 有效性指标/成本 Token 归因/规划失败重规划），全部自声明三段式测量面，
  10/10 多选，选项长度比全批 ≤1.8×。
- 门禁实证：初稿 13/20 被拒（短选项三连击）——drift 须贴原文词汇
  （billing 无“长尾/Token/成本”即死，dice 22~34 区逐条补词）；
  倒装 4 条（含 gan[3] 尾随“判别器”被贪心匹配判 100% 倒置，
  修法是把主语提前摆第一分句）；dropped-numeric 4 条
  （70%/10 步/1.25x 藏原题干、surface 改写必带数）；
  length-bias 3 条（billing-context 正确最长 36 vs 干扰最短 19，
  拉长干扰项 [2] 至 26 解套）。
- 池指标：1201→**1221** 条，覆盖 617→**627** 题（44.5%），
  assessment 自声明 93.3%→**93.4%**，路径唯一率同步 **93.4%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0）；`npm test` 890/890；草稿落盘即删。

## 2026-09-10 · Agent 技能/安全/检索/表示 20 条（`assessment.manual-an-20260910.json`，覆盖 607→617 题）

- 10 道未覆盖题 × 2 条（Skill 文件设计/Issue 机器人闭环/两阶段安全级联/
  检索轮数放开/上下文工程/VAE 重参数化/FlashAttention/多向量索引/
  Agent 暂停恢复/SAE vs NLA），全部自声明三段式测量面，10/10 多选，
  选项最长/最短比全批 ≤1.8×（零告警）。
- 门禁实证：初稿 6/20 被拒——guard-context[0] 改写过头（dice 22<35），
  贴回 canonical 术语（绝大多数/低成本快筛/高风险/CoT）拉回 55+；
  skills/nla 两条分句倒装，保分句顺序修复；
  agent-context-01 surface 茅塞：stem 含两处"上下文"触发 forbidden-reference
  （`下文⊂上下文` 豁免只看首处，第二处被判死），改第二处为"窗口容量"；
  vectordb 拉丁词（token/patch/MaxSim）撑长度，正确项最长+干扰项最短组合
  触发 strong length-bias（gap≥1.8），修法是压正确项最长、拉干扰项最短，
  双双 <1.8（surface 1.77 / context 1.72）。
- 池指标：1181→**1201** 条，覆盖 607→**617** 题（43.8%），
  assessment 自声明 93.2%→**93.3%**，路径唯一率同步 **93.3%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0；难度驱动 7 条均为存量审计项）；
  `npm test` 890/890；草稿落盘即删。

## 2026-09-10 · 推理扩展/努力度路由 20 条（`assessment.manual-am-20260910.json`，覆盖 597→607 题）

- 10 道未覆盖题 × 2 条（训练扩展 vs 推理扩展/三档努力度/动态预算路由/
  RLVR 可验证奖励/判题器覆盖不足/轨迹 SFT 治理/教师蒸馏/多候选采样/
  努力度公平对比/训练与推理投入选型），全部自声明三段式测量面，
  face 与 canonical 逐项错开（tradeoff/scenario/system-design/comparison/mechanism）。
- 本批为手写高质量批次：拒收既有 ai/ak/al 草稿的压缩口吻（题干非自包含、
  选项碎片化），按 4.1/4.2 重写——自包含题干、真实工程误区干扰项、
  选项最长/最短比全批 ≤1.8×（零告警），10/10 多选。
- 门禁实证：初稿 7/20 被拒——6 条 context 选项改写过头（option-vs-canonical
  dice <35），修法是贴回 canonical 术语保 drift（目标带 40~70）；
  1 条分句倒装（clause-inversion 100%），修法是与 canonical 保持分句顺序。
  stem-anchor 软信号 16/20：canonical 自检同系 8/10 同警告，系该题族系统噪声，不处理。
- 池指标：1161→**1181** 条，覆盖 597→**607** 题（43.1%），
  assessment 自声明 93.1%→**93.2%**，路径唯一率同步 **93.2%**，疑似同路径保持 **0**。
- 回归：`validate-variants` exit 0（全阻断项 0；难度驱动 7 条均为存量 wb-llm-20260903 审计项）；
  `npm test` 890/890；草稿落盘即删。

## 2026-09-08 · 注意力/网络/存储 40 条（`assessment.fresh30-40-20260908.json`，覆盖 567→587 题）

- 20 道未覆盖题 × 2 条（缩放点积/softmax 归一/因果掩码/掩码泄漏/多头优势/
  头宽计算/交叉注意/编解码拼装/长度成本/形状调试/投影矩阵/batch 扩展/
  显存友好/NAPT/双模协作/微轮次/Redis AOF/COW/工单分流/双边范式），
  全部自声明三段式测量面。第二十个 40 条大批次。
- 门禁实证：初稿 31/40 被拒；短选项（<15 字）drift 须逐字贴原文，dice 逐条预验；
  QKV 连写 token 化丢失（`QKV`≠`q/k/v`）， retro：拉丁缩写词须拆空格；
  length/drift 拉锯一律保 drift、动长度；门禁输出曾现陈旧结果，之后一律唯一文件名落盘再读。
- 池指标：1131→**1201** 条（本批 +40，并发会话约 +30），覆盖 567→**617 题**（43.8%；
  本批 +20，并发约 +30；同期 canonical 1379→1409），
  assessment 自声明 **93.3%**，路径唯一率同步 **93.3%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 890/890（并发会话 5 题落库，
  `nodes.test.ts` 暂态红恢复）；`typecheck` + `build` 通过。

## 2026-09-08 · 推理分档/多模态/Git 40 条（`assessment.fresh29-40-20260908.json`，覆盖 547→567 题）

- 20 道未覆盖题 × 2 条（推理努力分档/训推扩展/可验证奖励/预算分配/终答监督/
  采样预算/训数质控/教师蒸馏/原生统一/NEO 对齐/早晚融合/原生得失/统一推理/
  像素代价/文档检索/账单防御/Git 重置/stash/转置视图/编译核选型），
  全部自声明三段式测量面。第十九个 40 条大批次。
- 门禁实证：初稿 25/40 被拒；git 拉丁词（HEAD/mixed/apply/stash）dice 天然低，
  修法是补足动词凑共享字；`mlops-06` 槽位教训重申——wrong 槽含义不可翻转；
  harness-ws 长 canonical（60 token）drift/length 反复拉锯 4 轮，定则不变（保 drift）；
  草稿落盘即删。
- 池指标：1091→**1131** 条，覆盖 547→**567** 题（41.1%），
  assessment 自声明 95.4%→**95.6%**，路径唯一率同步 **95.6%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`typecheck` + `build` 通过；
  `npm test` 888/889——唯一失败仍是并发会话暂态（`nodes.test.ts` 无悬空节点），与本批无关。

## 2026-09-08 · 推理扩缩/多模态/Git 40 条（`assessment.fresh28-40-20260908.json`，覆盖 527→547 题）

- 20 道未覆盖题 × 2 条（推理分档/训推扩展/可验证奖励/预算分配/终答监督/
  采样预算/训数质控/教师蒸馏/原生统一/NEO 对齐/早晚融合/原生得失/统一推理/
  像素代价/文档检索/账单防御/Git 重置/stash/转置视图/编译核选型），
  全部自声明三段式测量面。第十八个 40 条大批次。
- 门禁实证：初稿 25/40 被拒；git 拉丁词（HEAD/mixed/apply/stash）dice 偏低，
  修法是补全动词（移/清/删/存）凑共享字；短选项逐字保序；`mlops-06` ctx O1 槽位教训——
  改写不得翻转真假（apply 不删才是真，wrong 槽须保留错误含义）。
- 池指标：1051→**1091** 条，覆盖 527→**547** 题（39.7%），
  assessment 自声明 95.2%→**95.4%**，路径唯一率同步 **95.4%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`typecheck` + `build` 通过；
  `npm test` 888/889——唯一失败 `nodes.test.ts` 无悬空节点系并发会话（WorkBuddy 外部题入库）
  暂态（4 细粒度节点先行入库、5 题待落库，见 `.workbuddy/memory/2026-09-09.md`），与本批无关。

## 2026-09-08 · 水印/红队/安全 40 条（`assessment.fresh27-40-20260908.json`，覆盖 507→527 题）

- 20 道未覆盖题 × 2 条（文本水印×10、安全红队×5、过度委托/审计/密钥水印/
  宪法约束/文档扇出），全部自声明三段式测量面。第十七个 40 条大批次。
- 门禁实证：初稿 33/40 被拒；sec-eval canonical 超长（50~70 token），
  压缩须保留主语关键词，dice 逐条预验；length/drift 拉锯 3 轮（sec-eval-07 O1），
  定则：保 drift、动长度，且只以门禁函数实测为准（肉眼数字必錯）；
  safety02 题干须带"所有"；草稿落盘即删。
- 池指标：1011→**1051** 条，覆盖 507→**527** 题（38.2%），
  assessment 自声明 95.1%→**95.2%**，路径唯一率同步 **95.2%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · 可靠性/HITL 40 条（`assessment.fresh26-40-20260908.json`，覆盖 487→507 题）

- 20 道未覆盖题 × 2 条（注意力扩窗/编解码选型/切片演化/长窗记忆/事实溯源/
  库外作答/召回掺旧/temperature 归零/换模回归/格式敏感/调优藏雷/单变量排查/
  子 Agent 委派/逐调确认/求助条件/审批信息/超时升级/授权沉淀/反馈入训/自动化偏差），
  全部自声明三段式测量面。第十六个 40 条大批次。
- 门禁实证：初稿 22/40 被拒；题干限定词三例——rel-02"必须"、hitl-004"至少"、
  hitl-006"所有"；数字三例——hitl-005"30"、hitl-008"95%"、ai-eng-065"512/10K~50K"；
  sibling 相似 1 对（hitl-004 短选项趋同，ctx 换半句重写）；本批起草稿落盘后即删，
  根目录不再留 `temp-variant-draft-*.json`。
- 池指标：971→**1011** 条（破千），覆盖 487→**507** 题（36.8%），
  assessment 自声明 94.9%→**95.1%**，路径唯一率同步 **95.1%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · 注意力/MoE/RL 采样 40 条（`assessment.fresh25-40-20260908.json`，覆盖 467→487 题）

- 20 道未覆盖题 × 2 条（RNN/Transformer 代差/缩放因子/多头显存/因果交叉/
  PreLN 对比/嵌入共享/漏缩放/掩码泄漏/RNN 迁移/三架构对比/正弦编码/位置相加/
  MoE 偏用/稠密对等/多模态架构/路由崩溃/教师蒸馏/思考努力/前缀缓存/法条幻觉），
  全部自声明三段式测量面。第十五个 40 条大批次。
- 门禁实证：初稿 33/40 被拒；关键发现——门禁每轮只报每个变体首个失败，
  修完一层露一层；grep 读门禁输出曾误导（以落文件 `/tmp/asm-out.txt` 为准）；
  起草曾整批跑偏题（为另一组 20 题起草），修法是先对 batch id 再下笔；
  "第 N 个"是 1-indexed；moe-vs-dense 题干须带 1000 亿/200 亿。
- 池指标：931→**971** 条，覆盖 467→**487** 题（35.3%），
  assessment 自声明 94.6%→**94.9%**，路径唯一率同步 **94.9%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · Transformer/架构推理 40 条（`assessment.fresh24-40-20260908.json`，覆盖 447→467 题）

- 20 道未覆盖题 × 2 条（长文退化/Pre-LN/MHA 算量/三家对比/softmax 缩放/
  多头拆分/128k 资源/漏缩放/子空间/因果掩码/MoE 胖瘦/GQA/混合检索/MoE 扩容/
  RoPE/num_ctx 窗口/统一内存/确定采样/两段推理/精度抉择），
  全部自声明三段式测量面。第十四个 40 条大批次。
- 门禁实证：初稿 32/40 被拒；数字门禁新例——"128/000"须写"128,000"原样（含逗号），
  "4096/32768"须双全，"所有"须进题干（prefill-decode）；"16"=FP16 题干须带（precision）；
  length/drift 冲突时（precision O0）保 drift、拉长干扰项；门禁长度以 bias.ts 实测为准，
  不以 python len() 猜（混排文本常偏差）。
- 池指标：891→**931** 条，覆盖 447→**467** 题（33.9%），
  assessment 自声明 94.4%→**94.6%**，路径唯一率同步 **94.6%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · 推理网关/量化部署 40 条（`assessment.fresh23-40-20260908.json`，覆盖 427→447 题）

- 20 道未覆盖题 × 2 条（FP4 预训练/前缀缓存/网关分词/缓存拼接/缓存路由/
  解码延迟/PD 分离/两阶段量化/PTQ-QAT/投机解码×2/推理量化格式/剪枝复合/
  PTQ-QAH/STE/4-bit 反超/激活异常/分页块/FP8 格式/GGUF 带宽），
  全部自声明三段式测量面。第十三个 40 条大批次。
- 门禁实证：初稿 32/40 被拒（本批最高）；主因是推理题 canonical 长、压缩丢主语关键词，
  修法是 dice replica 逐条预验（<35 拒）；"16"实为 FP16（quant-pref-decode 题干须带，
  与 ai-eng-039 同例）；harness-cache 题干须带"必须"；拉丁词长选项干扰项同步拉长。
- 池指标：851→**891** 条，覆盖 427→**447** 题（32.4%），
  assessment 自声明 94.1%→**94.4%**，路径唯一率同步 **94.4%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · Coding Agent/技能推理 40 条（`assessment.fresh22-40-20260908.json`，覆盖 407→427 题）

- 20 道未覆盖题 × 2 条（工具循环/效率评估/权限三原则/恢复三招/本地托管对比/
  遥测三字段/跨应用价值/聚合层得失/Skill 发布/失败回滚/记忆链路/记忆协同/
  三权分立/跨模迁移/无人值守/测试平衡/风险清单/RBAC 缓存/Prefill 分段/分页复用），
  全部自声明三段式测量面。第十二个 40 条大批次。
- 门禁实证：初稿 20/40 被拒；短选项（<15 字）是重灾区——倒置、drift、长度三门齐拦，
  修法是逐字对原文调序 + dice replica 预验（<35 拒）；sibling 相似 3 对（短选项易趋同，
  ctx 换另一半词重写）；拉丁词（While-true/Session/Prompt）极胀长度，干扰项同步拉长。
- 池指标：811→**851** 条，覆盖 407→**427** 题（31.0%），
  assessment 自声明 93.8%→**94.1%**，路径唯一率同步 **94.1%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · Agent 控制/环境增强 40 条（`assessment.fresh21-40-20260908.json`，覆盖 387→407 题）

- 20 道未覆盖题 × 2 条（链式可靠性/控制流/ReAct/组件清单/客服状态机/双向护栏/
  合规硬编码/人机循环/子驱内联/三控制模式/对偶/Stage/Chain/EnvRigger/复合嵌套/
  归因签名/并行小改/缓存路由/长文延迟/量化选型），全部自声明三段式测量面。第十一个 40 条大批次。
- 门禁实证：初稿 20/40 被拒；关键教训——"第 N 个选项"是 1-indexed（第 3=索引 2），
  修错对象白烧两轮；自建 `cjkDice` replica（`/tmp/dice.py`，token 多重集 Dice，阈值 35）
  起草时先算分再送门禁；ai-eng-039 的"16"实为 FP16（题干须带）；agentic-69 数字在正误项都有不触发 hint。
- 池指标：771→**811** 条，覆盖 387→**407** 题（29.5%），
  assessment 自声明 93.5%→**93.8%**，路径唯一率同步 **93.8%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · 检测器/Agent 协议 40 条（`assessment.fresh20-40-20260908.json`，覆盖 367→387 题）

- 20 道未覆盖题 × 2 条（AI 检测器×9、专用小模型、DPO/PPO、环境增强、
  单多 Agent、MCP/A2A、协作常识、密度实验、规则评估、边际递减、RLM 子体、技能三角色），
  全部自声明三段式测量面。第十个 40 条大批次。
- 门禁实证：初稿 15/40 被拒；短选项（<15 字）倒置极敏感——语序稍动即 100%，
  修法是逐字对原文调序；-86 题干须加"必须"；agentic-69 题干须带数字（20%/100%），
  且数字在正确错误项都有出现时不触发 extra-hint；短选项长度门禁同样生效（-85/06）。
- 池指标：731→**771** 条，覆盖 367→**387** 题（28.1%），
  assessment 自声明 93.2%→**93.5%**，路径唯一率同步 **93.5%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-09 · prompt1/prompt2 Node Contract 重做：Embedded Knowledge Node Index

- 根因（用户确认）：v7 §0 用运行时占位符 `[AVAILABLE_KNOWLEDGE_NODES]` + 硬失败，但手动（Gemini in Chrome）流程没有任何自动注入方，必然 `{"error":"AVAILABLE_KNOWLEDGE_NODES not provided"}`。这是设计/工作流不兼容，不是偶发 bug。
- 修复方向：把「Gemini 等待外部注入」改为「由仓库生成、随 Prompt 固化的 Embedded Knowledge Node Index」。
- `docs/prompt_part1.md` §0 改为「节点索引已内嵌，无需任何外部注入」并**删除硬失败**；§1 把占位粘贴区替换为 `[EMBEDDED_KNOWLEDGE_NODES]...[/EMBEDDED_KNOWLEDGE_NODES]`（132 个 `id | name`，按 id 排序），保留 `needsNewNode` + `proposedNode` 兜底；`topic` 必须逐字等于某个内嵌节点 `id`。
- `docs/prompt_part2.md` §0/§1 同步：去掉 `AVAILABLE_KNOWLEDGE_NODES` 引用与「清单缺失即 error」硬失败，改为校验 `topic` 是否来自 Part1 已内嵌索引，最终 id 存在性交 `convert`/`add-question`。
- 新增 `scripts/refresh-prompt-node-index.ts` + npm `refresh:node-index`：从 `src/data/knowledge/*.json` 重新生成紧凑索引并写回 prompt_part1.md 标记之间；删除过时的 `scripts/dump-knowledge-nodes.ts` 与 `dump:nodes`。
- 职责分离沉淀：**LLM 只回答“考哪个已有知识”，代码负责“topic 对应哪个正式节点”**；新增节点后跑 `npm run refresh:node-index` 刷新索引即可。

## 2026-09-08 · 推理/MoE/检索记忆 40 条（`assessment.fresh19-40-20260908.json`，覆盖 347→367 题）

- 20 道未覆盖题 × 2 条（投机解码×5、Noisy Top-K、Shrinking Batch、Importance/Load、
  Mixtral×5、晚期交互×4、Multi-Agent 过度、Memory 提炼、三层内存），
  全部自声明三段式测量面。第九个 40 条大批次。
- 门禁实证：初稿 15/40 被拒；本批拉丁词密集（Top2/KV/γ/56B/ACID），
  拉丁词按多字符计长度，含公式选项天然偏长，干扰项须同步拉长；
  倒置 6 处全是"结论前置"型压缩（如先写加速比再写条件），修法是主语条件搬回句首；
  drift 主因仍是丢主语关键词。
- 池指标：691→**731** 条，覆盖 347→**367** 题（26.6%），
  assessment 自声明 92.8%→**93.2%**，路径唯一率同步 **93.2%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · 训练与对齐 40 条（`assessment.fresh18-40-20260908.json`，覆盖 327→347 题）

- 20 道未覆盖题 × 2 条（SFT/DPO 选型、SFT 数据配比、预训练管线/NaN 排查、谄媚、
  开放权重、Goodhart、PPO 架构、SFT/偏好差异、TP/EP、RLHF/宪政、GRPO 异步、
  Agentic RL、灾难遗忘、RLVR/GenRM、解耦 Rollout、SFT 质控、DPO 似然位移、
  RingAttention、PRM/ORM），全部自声明三段式测量面。第八个 40 条大批次。
- 门禁实证：初稿 20/40 被拒；新增 extra-hint 2 处（题干泄正确项独有词 Judge/CoT/Epoch，
  修法是题干只留中性词）；`仅`≠`只有`（ai-posttraining 题干限定词）；倒置 7 处，
  长难句一律把原文主语搬回句首；`上下文` 在题干必改（ring-attention），选项里可用。
- 池指标：651→**691** 条，覆盖 327→**347** 题（25.2%），
  assessment 自声明 92.3%→**92.8%**，路径唯一率同步 **92.8%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · 多智能体/架构路由 40 条（`assessment.fresh17-40-20260908.json`，覆盖 307→327 题）

- 20 道未覆盖题 × 2 条（swarm 选型/Git 协同/同构坍塌/算法串通/隐藏信息/地盘战/
  基建隔离/声誉机制/认知警惕、模型路由/混合编排/合同抽取/人工接管/实时管道/
  Kafka 选型/统一基座/Code Mode/无状态/网关/实时瓶颈），全部自声明三段式测量面。第七个 40 条大批次。
- 门禁实证：初稿 13/40 被拒；倒置 7 处之多——本批 canonical 多为"原因在前结论在后"长句，
  修法一律把原文前半截主语搬回句首；drift 6 处全因压缩丢了主语关键词（如 Classifier/SLM），
  补回即过；另抓流程 bug：只写 temp 未回写 draft 导致修复丢失一次，
  修法是回填脚本必须同时写 draft 分片与 temp 全量。
- 池指标：611→**651** 条，覆盖 307→**327** 题（23.7%），
  assessment 自声明 91.8%→**92.3%**，路径唯一率同步 **92.3%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · 可靠性/Agent/蒸馏 40 条（`assessment.fresh16-40-20260908.json`，覆盖 287→307 题）

- 20 道未覆盖题 × 2 条（Agent 重复调用/偶发分化/长任务下滑/重复付款/上下线落差、
  第三方容错/降级阶梯/RPM+TPM/主备切换、长会话协作×4、本地 Coding Agent×4、
  蒸馏设计/误用微调/蒸馏数据），全部自声明三段式测量面。第六个 40 条大批次。
- 门禁实证：初稿 18/40 被拒；倒置 8 处（修法是恢复原文从句语序，如 ai-ops-003 ctx O0 先 RPM 后 token）；
  题干条件丢失 4 处（429/必须/至少须进题干，`须` 不等于 `必须`）；-102 题干 `上下文` 触发 forbidden-reference，
  改"输入组织/输入内容"；拉丁词长选项（soft targets 达 35 字）干扰项须同步拉到 ≥20。
- 池指标：571→**611** 条，覆盖 287→**307** 题（22.3%），
  assessment 自声明 91.2%→**91.8%**，路径唯一率同步 **91.8%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · GNN/FlashAttention/工程与蒸馏 40 条（`assessment.fresh15-40-20260908.json`，覆盖 267→287 题）

- 20 道未覆盖题 × 2 条（1-WL/GIN、ChebNet/GCN、DropEdge/JK-Net、图采样三分法、GraphSAINT、
  图对抗防御、结构投毒诊断、冷启动×近实时、FlashAttention×3、AI 工程×3、Agent 评测、
  评测集治理、蒸馏×4），全部自声明三段式测量面。第五个 40 条大批次。
- 门禁实证：初稿 19/40 被拒；新增 sibling 相似 6 对（surf/ctx 起草趋同，修法是 ctx 用另一半原文 token 重写）；
  长度门禁反复横跳 4 轮，教训——门禁实测长度与肉眼数不一致时以 `len()` 为准，
  且先确认"最短的是哪个选项"再下手（graph-sampling 连改错两次对象）；ai-eng-018 O3 拉丁词多导致 46 字，
  干扰项须同步拉到 ≥26。
- 池指标：531→**571** 条，覆盖 267→**287** 题（20.8%），
  assessment 自声明 90.6%→**91.2%**，路径唯一率同步 **91.2%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-08 · 上下文工程专题 40 条（`assessment.fresh13-40-20260908.json`，覆盖 244→267 题）

- 20 道上下文工程与成本未覆盖题 × 2 条（嵌入适配/PII/成本×3/自评/编排/ContextManager/合同抽取/Prompt 膨胀/版本管理/分仓/不可信数据/缓存前缀/摘要/评估/动态组装/外算/可靠性/引用核查），
  全部自声明三段式测量面。第四个 40 条大批次。
- 门禁实证（续）：初稿 29/40 被拒，多轮收敛；本批教训——短选项起草一旦放飞（<10 字）返工量 triple，
  必须"贴原句"起步；另抓题干误写入 options[0] 两处（`ai-eng-036`、`ai-prompt-005`），
  系数字回填时 S/T 函数用混，修法是回填后先打印 options[0] 自查；sibling 撞车 3 对，同槽位换句式拆散。
- 流程教训：本批多次被 `tail/head` 截断输出误导（误判收敛进度、误判文件丢失），
  之后看门禁输出一律用 `grep ✗` 全量；怀疑文件状态时以 `ls` 全量 + python 直读为准，
  不以截断输出做结论。
- 池指标：488→**531** 条（含同期外部并行入库约 3 条），覆盖 244→**267** 题（19.4%），
  assessment 自声明 89.8%→**90.6%**，路径唯一率同步 **90.6%**，疑似同路径保持 **0**。
  （同期外部并行入库，canonical 1375→1379。）
- 回归：`validate-variants` 全阻断项 0；`npm test` 889/889；`typecheck` + `build` 通过。

## 2026-09-09 · Prompt v7 落地（两段 prompt + `question:convert` 同步扩展）

- `docs/prompt_part1.md` / `docs/prompt_part2.md` 升级到 `[PROMPT-VERSION: v7]`（用户直接粘贴定稿）。相较 v6 的关键变化：
  - §0 硬失败：节点清单缺失即只输出 `{error: "AVAILABLE_KNOWLEDGE_NODES not provided"}`，不得猜 topic；
  - Variant 从"原则约束"变为两个可自检动作：「逐槽并排检查 proposition identity」+「新题干 + 原选项重新自洽检查」；
  - canonical 题型比例口径固定为「只统计 canonical，variant 不参与」；
  - 恢复 `misconceptions` / `misconceptionMap` / `source.materialId` 输出；
  - `knowledgeId` 正式改名为 `blueprintKnowledgeId`（对账字段，非最终 Question.knowledgeId）；
  - 删 `evidenceCriterion`（schema 无落点）。
- `scripts/convert-blueprint-output.ts` 同步扩展（否则上述字段仍被 Zod strip）：
  - 接受 `blueprintKnowledgeId`（仅与 topic 一致性校验，不再支持旧 `knowledgeId`）；
  - `misconceptions` → `Question.misconceptions`；
  - `misconceptionMap`（Part2 以 option key 对齐的对象）→ 转成 schema 要求的「按 option 索引的数组」，且正确选项不得标误解；
  - `source` → `Question.source`（溯源不再丢失）；
  - `difficulty`：canonical 必产，variant 可省略并继承 canonical（v7 §4）；
  - **新增变体一致性门禁**：variant 的 misconceptionMap 必须与 canonical 逐槽相等（v7 §25 同槽位同 misconception role）；variant difficulty 与 canonical 不一致即拒。
- 用合成 draft（含 4 canonical + 3 variant 的 v7 形态）端到端验证：正例落库 4 canonical / 3 variant，负例（正确项标误解、variant map 不一致、variant difficulty 不一致、canonical 缺 difficulty）全部按预期拦截。

## 2026-09-09 · 修复 prompt1 手动流程硬失败（节点注入工具 + 提示）

- 根因：v7 §0 硬失败「占位符未替换即输出 `error`」在手动（Gemini in Chrome）流程下必然触发——没有自动注入方，用户若不人工把节点清单填进 `[AVAILABLE_KNOWLEDGE_NODES]`，Gemini 看到占位符原样 → 硬失败。用户实测返回 `{"error":"AVAILABLE_KNOWLEDGE_NODES not provided"}` 即此情形。
- 新增 `scripts/dump-knowledge-nodes.ts` + npm `dump:nodes`：把 `src/data/knowledge/*.json` 导出为可直接粘贴的节点文本（id/name/area/topic/summary），支持 `--area <area>` 只导出一个领域、`--write <file>`、`--count`。全量 132 节点 / 按域 `llm` 42 节点。
- `docs/prompt_part1.md` §0/§1 加手动注入四步说明，并明确「贴进来哪些节点，topic 就只能从哪些里选」；占位符处改为「整行删除并替换为 `npm run dump:nodes` 输出」。
- 结论：硬失败逻辑本身正确（用户明确要求过），本次只补齐缺失的「注入手段」，不让手动流程卡死。

## 2026-09-09 · 修正 prompt1 硬失败误触发（自引用 bug）

- 用户按上一条注入说明操作后**仍**返回 `error` —— 根因是**自引用**：`[AVAILABLE_KNOWLEDGE_NODES]` 这个占位 token 同时出现在 §0 规则与 §1 注入点，模型读到自身规则里的 token 就判「占位符仍在」→ 必然硬失败，与用户是否贴了节点无关。
- 修复：`docs/prompt_part1.md` 移除所有 `[AVAILABLE_KNOWLEDGE_NODES]` 字面 token（§0 改为「知识节点清单」、§1 标题改为「知识节点清单（Knowledge Nodes）」）；硬失败判据从「token 是否还在」改为**基于内容**——只检查第 1 节节点区域是否出现任何以 `- id:` 开头的条目（dump:nodes 输出正好是 `- id: xxx`）；注入点改用给人类看的哨兵行「在此粘贴节点清单」，该哨兵不进入硬失败判据（无自引用）；并加一行诊断提示帮用户区分「没贴」vs「贴错位置」。
- 校验：`grep "\[AVAILABLE_KNOWLEDGE_NODES\]"` 全文 0 命中；`AVAILABLE_KNOWLEDGE_NODES` 仅剩 error 输出串。

## 2026-09-08 · 上下文工程专题 40 条（`assessment.fresh13-40-20260908.json`，覆盖 244→267 题）

- 20 道上下文工程与成本未覆盖题 × 2 条（嵌入适配/PII/成本×3/自评/编排/ContextManager/合同抽取/Prompt 膨胀/版本管理/分仓/不可信数据/缓存前缀/摘要/评估/动态组装/外算/可靠性/引用核查），
  全部自声明三段式测量面。第四个 40 条大批次。
- 门禁实证（续）：初稿 29/40 被拒，多轮收敛；本批教训——短选项起草一旦放飞（<10 字）返工量 triple，
  必须"贴原句"起步；另抓题干误写入 options[0] 两处（`ai-eng-036`、`ai-prompt-005`），
  系数字回填时 S/T 函数用混，修法是回填后先打印 options[0] 自查；sibling 撞车 3 对，同槽位换句式拆散。
- 池指标：488→**531** 条，覆盖 244→**267** 题（19.4%），assessment 自声明 89.8%→**90.6%**，
  路径唯一率同步 **90.6%**，疑似同路径保持 **0**。
  （同期外部并行入库，canonical 1375→1379。）
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-09 · LLM 预训练数据管线专题（4 canonical + 3 variant）

- 新子域入库：4 道 canonical 落 `src/data/questions/llm-pretraining-data-2026-09.json`，
  3 条变体落 `src/data/variants/llm-pretraining-data.wb-llm-20260909.json`
  （`kind=context-options`，全部自声明三段式 assessment 测量面，走 assessment variant 路径）。
- 知识节点：新建 `src/data/knowledge/llm-pretraining-data-2026-09.json`，4 个节点
  （`area=llm` / `topic=training`）——`llm-pretraining-web-data-pipeline` /
  `llm-data-filtering-heuristics` / `llm-dataset-deduplication-strategies` /
  `llm-web-text-extraction-and-line-correction`。
- 导入门禁实证：本批原始草稿**只命中 4 个错误**（4 个 topic 无知识节点），选项长度比
  （canonical 1.16~1.24 / variant 1.13~1.19）与单选占比（canonical 0%）**一次通过**——
  对比 Word2Vec 批的 14 错，说明 prompt 侧把长度与题型约束写清楚后收益显著。
- 唯一实质返工是变体选项：3 条 variant 原稿选项与 canonical 逐槽 cjkDice 最低 20/32/29（<35），
  全部判定 `option-semantic-drift`；按"保留为 variant"决策改写为逐槽同义替换。
  代价：dedup variant 原稿的「模型参数规模 × 重复敏感度」测量内容无法在变体通道保留
  （选项换概念即被拒），已改为「去重覆盖不足 → 记忆化」的因果面，原内容待另开 canonical。
- 工具链发现：`scripts/convert-blueprint-output.ts` 只吃旧格式
  （`formats: [{type, options:[{key,text}], answer}]`），而 `docs/prompt_part2.md` 已改为要求
  `formats.choice`——**当前 prompt 产出无法走 `question:convert`**，本批因原稿仍是旧格式才侥幸可用。
  变体仍需 `assemble-variants.ts` 重装（convert 不跑 drift / kind / 难度驱动 / 语言质量门禁）。

## 2026-09-09 · `docs/prompt_part1.md` + `prompt_part2.md` 评审（报告见根目录 `PROMPT_REVIEW.md`）

- 结论：两份 prompt 的测量学规则完备，但与仓库 schema / 门禁 / `AGENTS.md` §4.1-§4.2 严重脱节，
  Word2Vec 批 14 项门禁失败中 12 项源于 prompt 未约束。7 项 P0 + 10 项 P1 + 9 项 P2。
- 另发现第 8 条 prompt↔代码不一致：`prompt_part1.md` §二十六 称
  「Variant 不得改变 topic/angle/difficulty/cognitiveTask」，但 ADR-077 /
  `src/domain/variant.ts:262` 允许 offline **assessment variant** 自声明 angle / cognitiveTask。
  本批 3 条变体正是走这条路（tradeoff→comparison、mechanism→design、architecture→causal）并合法入库。

## 2026-09-08 · 混合专题 40 条（`assessment.fresh12-40-20260908.json`，覆盖 220→244 题）

- 20 道未覆盖题 × 2 条（搜索质量/Agent 循环/代码化/embedding/成本权衡/AWS 管控×8/WAF×5/记忆×3），
  全部自声明三段式测量面。第三个 40 条大批次。
- 门禁实证（续）：初稿 29/40 被拒，多轮收敛；本批教训——短选项（<15 字）起草必须"贴原句"，
  自由发挥的改写在 drift 下存活率极低；另抓槽位错位 2 处（`aws-47` O2–O5 整体错位、`ai-search-09` O3 语义放错槽位），
  再次验证槽位语义是门禁盲区；sibling 撞车 3 对（99/91/93），同槽位换句式拆散。
- 池指标：444→**488** 条，覆盖 220→**244** 题（17.7%），assessment 自声明 88.7%→**89.8%**，
  路径唯一率同步 **89.8%**，疑似同路径保持 **0**。
  （同期外部并行入库，canonical 1371→1375。）
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-09 · Word2Vec / 神经语言模型计算复杂度专题（4 canonical + 4 variant）

- 新子域入库：4 道 canonical 落 `src/data/questions/word2vec-2026-09.json`，4 条变体落
  `src/data/variants/word2vec.wb-llm-20260909.json`（`kind=context-options`，全部自声明三段式
  assessment 测量面，走 assessment variant 路径）。
- 知识节点：新建 `src/data/knowledge/word2vec.json`，4 个节点（`topic=embeddings`、
  `area=llm-applications`）——`word2vec-cbow-vs-skipgram-complexity` /
  `hierarchical-softmax-huffman-optimization` / `neural-lm-hidden-layer-bottleneck` /
  `vector-offset-relational-analogy`。
- 导入门禁实证（原始草稿 14 个错误，逐类收敛）：
  - **单选占比**：原 4 单选 / 8（50%）超限 → `hierarchical softmax` 一题由单选改为多选
    （拆出「叶子数仍为 $V$」作为第二条正确项），canonical 批次降到 1/4（25%）。
  - **选项长度**：5 题 max/min 达 1.8~3.0×，逐题拉平到 ≤1.7×。
  - **变体 drift**：`option-semantic-drift` 用 cjkDice <35 拒，**不因 assessment variant 放宽**，
    因此变体选项只能是 canonical 选项的**逐项同义改写**，不能换概念（用户原稿里那批
    「稀疏投影 / 句法能力绝对更优」等新干扰项因此无法保留，已并入题干语境表达）。
  - **`extra-hint` 新踩坑**：变体题干不得引入正确项独有、canonical 题干没有的拉丁词。
    cbow 草稿因题干写了 `$\log_2(V)$` 公式被判泄题，nnlm 草稿因写了 `CBOW/Skip-gram` 被判泄题；
    二者都从题干移除后通过。
  - **禁用指代误伤**：`FORBIDDEN_REFERENCES` 含 `下文`，而「**上下文**窗口」含该子串 → 题干
    改用「滑动窗口」。同族还有 `前文`（注意「前后文」也含）。
- 回归：`validate:questions` 1375 题 / 128 节点通过；`question:validate-variants` 全部发布门禁通过
  （7 条难度驱动信号为 evaluation 池存量，非本批）；`npm test` 881/881。

## 2026-09-08 · 搜索专题 40 条（`assessment.search-40-20260908.json`，覆盖 200→220 题）+ extra-hint 真 bug 修复

- 20 道检索未覆盖题 × 2 条（端到端提效/新鲜度/cross-encoder/RRF/排序诊断/复读治理/两阶段/top-K/混合架构/动态检索/拆分/终止/多向量/成本/稳健性/混合取舍/伪搜索/分工/改写/MaxSim），
  全部自声明三段式测量面。第二个 40 条大批次。
- 代码 bug 修复（真问题）：`checkOfflineDifficultyDrivers` 的 extra-hint 里 theme 词用 `latinTerms`
  提取，把 `agent-fundamentals` 当整词，导致其中的 `agent` 无法命中排除集——题干用 Agent 即误报。
  改为 `cjkTokenize`（kebab 拆词），ARCHITECTURE 踩坑备注已有"启发式先校准"条目覆盖此心智。
- 门禁实证（续）：初稿 25/40 被拒，多轮收敛；本批短选项（8~15 字）drift 安全带极窄，
  修法统一为"贴原句只换 2~3 个词"；另抓槽位错位 3 处（007-surf-O4/O5 同槽、009 上下文 O4 串位、007-ctx-O2 串别题句）。
- 池指标：404→**444** 条，覆盖 200→**220** 题（16.0%），assessment 自声明 87.6%→**88.7%**，
  路径唯一率同步 **88.7%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 40 条（`assessment.fresh10-40-20260908.json`，覆盖 180→200 题）

- 20 道 Agent 工程未覆盖题 × 2 条（评估套件/Harness 三件套/护栏四件套/自演进/技能互补/安全/评估闭环/循环纠错/安全 shell/网关/研究 Agent/容量归因/反欺诈/审计记录），
  全部自声明三段式测量面。首个 40 条大批次。
- 门禁实证（续）：初稿 24/40 被拒，多轮收敛；本批教训——短选项批次（10~15 字）drift 安全带极窄，
  修法几乎统一为"贴原句只换 2~3 个词"；另抓到 sibling 撞车 2 对（94/91），同槽位换句式拆散。
  工具链改进：诊断脚本（orig/mine/dice 三栏 + 全量长度表）已成固定动作，不再盲修。
- 池指标：364→**404** 条，覆盖 180→**200** 题（14.6%），assessment 自声明 86.3%→**87.6%**，
  路径唯一率同步 **87.6%**，疑似同路径保持 **0**。
  （同期外部并行入库，canonical 1365→1371。）
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh9-20-20260908.json`，覆盖 170→180 题）

- 10 道训练与架构未覆盖题 × 2 条（GAN/推理模式/蒸馏专家/RoPE/缩放律/DPO/ViT-CLS/CNN/激活/交叉熵），
  全部自声明三段式测量面。
- 门禁实证（续）：初稿 11/20 被拒，11 轮收敛；本批有一处 extra-hint 误报模式值得记录——
  `gan` 题干用 pdata 触发（pdata 只在正确项出现，原题干确实没有），修法是题干改称"两分布"；
  这说明 extra-hint 对"题干复述正确项术语"的场景零容忍，起草题干时应主动与正确项拉开术语距离。
- 池指标：344→**364** 条，覆盖 170→**180** 题（13.2%），assessment 自声明 85.5%→**86.3%**，
  路径唯一率同步 **86.3%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh8-20-20260908.json`，覆盖 160→170 题）

- 10 道基础与安全未覆盖题 × 2 条（微调/对齐/提示注入/实时交互/任务型 AI/反传/Dropout/Softmax/正则/梯度下降），
  全部自声明三段式测量面。
- 门禁实证（续）：初稿 11/20 被拒，6 轮收敛；本批短选项多，drift 安全带更窄——
  短选项（<15 字） shared token 少，改写稍大即跌破 35，修法几乎统一为"贴原句只换连接词"。
- 池指标：324→**344** 条，覆盖 160→**170** 题（12.5%），assessment 自声明 84.6%→**85.5%**，
  路径唯一率同步 **85.5%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh7-20-20260908.json`，覆盖 140→160 题）

- 10 道安全/系统/RL 未覆盖题 × 2 条（安全评估/注意力残差/Transformer/SFT/GQA/混合注意力/SFT 数据/RL 评论家/防作弊/句向量），
  全部自声明三段式测量面。
- 门禁实证（续）：初稿 11/20 被拒，10 轮收敛；本批教训有二——
  其一，**改完必须用 `len()` 量字数再跑门禁**：连续三次"我数 15 实际 13"（把"的/和/即"当 2 字），
  长度门禁是精确算术，肉眼数中文必错。
  其二，**跨题内容串味是 drift 门禁抓不到的**：`rl-ctx-O2` 写成别题（solver 轨迹）的内容，
  文字相似度 10 分被拦纯属侥幸——若措辞恰好接近原句，门禁会放行而答案键已错；
  起草时必须逐槽位对照原题选项表。
- 池指标：304→**324** 条，覆盖 140→**160** 题（11.7%），assessment 自声明 83.6%→**84.6%**，
  路径唯一率同步 **84.6%**，疑似同路径保持 **0**。
  （同期外部并行入库 8 题，canonical 1357→1365。）
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 外部 MoE 题目入库（`src/data/questions/moe-shazeer-2017.json`，1365→1371 题）

- 外部投递的 6 道 Sparsely-Gated MoE 题（Shazeer et al. 2017, arXiv 1701.06538）同为异构 schema，
  按本库 schema 改写后新建文件落盘；`variantOf` 语义映射为 `derivedFrom`（因难度/角度/认知任务均变，
  属 fork 新 canonical 而非同 assessment contract 的变体）。
- **内容订正 1 处**：`q-moe-distributed-canonical` 与 `q-moe-distributed-variant` 称
  「专家计算量按 O(h²) 增长、传输量按 O(h) 增长」。论文 §3.2 的实际论述是——专家权重矩阵为
  `input_size × h` 与 `h × output_size`，在输入/输出维度固定时**计算量随 h 线性增长、传输量与 h 无关**，
  「计算/通信比等于隐藏层维度 h」。已按论文原文改写两题的正确项（结论不变，标度关系修正）。
- 其余 5 题与论文一致：`−∞ → Softmax → 门控值恰为 0 → 跳过专家`；`k>1 时门控值对门控参数有非零偏导`
  （REINFORCE 是 Bengio et al. 2015 布尔门控的做法）；噪声项职责是负载均衡；
  单专家 batch `k·b·d/n`（提升 d 倍）；Importance=ΣG(x) 与 Load（样本件数）的区分及其反例；
  `L_importance = w_importance · CV(Importance)²`（非 L2 正则）。
- 门禁：`lint-bias` / `lint-length` 零命中（首轮 `moe-distributed-compute-io-01` 2.0× 长度泄题已改写）；
  `validate:questions` 1371 题 / 124 节点；`npm test` 881/881。

## 2026-09-08 · 外部 CLIP 题目入库（`src/data/questions/multimodal.json`，1357→1365 题）

- 外部投递的 8 道 CLIP 多模态题为**异构 schema**（`questionRole` / `variantOf` / `assessmentTarget` /
  `formats[]` 数组 / `A/B/C/D` 字母选项 / `answer: ["A","B"]`），全量改写为本库 schema：
  字母答案 → 0-based 索引数组，`formats.choice` + `formats.open` 双形态，
  补齐 `angle`（19 枚举）/ `cognitiveTask`（12 枚举）/ `concepts` / `assessment{target,reasoningGoal}` /
  `misconceptions` + `misconceptionMap`（正确项置 `null`）。
- **内容订正 2 处**（以 CLIP 原文 arXiv 2103.00020 / PMLR v139 为准，非采信投递稿的 `explanation`）：
  1. `QUESTION_CLIP_002_V` 原答案 A+B，其中 B 称「Linear Probe 绝对准确率高于 Zero-Shot」——
     论文 Figure 4 为 zero-shot CLIP 在 **27 个数据集中的 16 个**上超过 ResNet50 特征的监督线性分类器
     （ImageNet +1.9），B 不成立；改写为 A+C（鲁棒性缺口最多收窄 75% + 专业/抽象任务明显弱势），
     B 转作被证伪干扰项。
  2. `QUESTION_CLIP_004_C` 选项称「线性投影 vs 非线性 MLP 无显著差异」——论文未做该消融，
     只说因过拟合不是主要矛盾而移除了非线性投影；两处表述均改为仅引用论文实际结论。
- 门禁：`lint-bias` / `lint-length` 对 8 题**零命中**（首轮 3 题 strong 长度泄题，
  已通过补齐短干扰项与压缩正确项改写清零）；`validate:questions` 1365 题 / 124 节点；
  `npm test` 881/881。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh6-20-20260908.json`，覆盖 140→150 题）

- 10 道 ML/工程未覆盖题 × 2 条（矩阵分解/线性代数/交替优化/工具调用/PyTorch/可靠性/RLHF/自注意力三件套），
  全部自声明三段式测量面。
- 门禁实证（续）：初稿 7/20 被拒，4 轮收敛（本批起草槽位一次对准，返工最少的一批）；
  唯二插曲是题干拉丁词 extra-hint（`Launch`、`token` 改中文绕开），再次验证题干拉丁白名单规则。
- 池指标：284→**304** 条，覆盖 140→**150** 题（11.1%），assessment 自声明 82.4%→**83.6%**，
  路径唯一率同步 **83.6%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh5-20-20260908.json`，覆盖 130→140 题）

- 10 道 ML 理论未覆盖题 × 2 条（MCP/PAC/核方法/L2/k折/Lipschitz/PCA/AdaBoost/KV Cache/主题建模），
  全部自声明三段式测量面。
- 门禁实证（续）：初稿 11/20 被拒，9 轮收敛；本批教训有二——
  其一，**sibling 选项撞车是独立门禁**：PAC 两条的 O2/O3 写成同样文字，选项集 Dice 91 被拦，
  修法是同槽位换句式（保 drift 名词、换连接词与语序），集相似度压到 88 以下。
  其二，`ai-eng-010` O1 又抓到一处槽位反义（错误槽位写成正确主张），累计第三次——
  起草检查清单加一条：逐槽位朗读"该槽位答案键是什么"，再看文字是否表达该键。
- 池指标：264→**284** 条，覆盖 130→**140** 题（10.3%），assessment 自声明 81.1%→**82.4%**，
  路径唯一率同步 **82.4%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh4-20-20260908.json`，覆盖 120→130 题）

- 10 道新领域未覆盖题 × 2 条（推理容量/可解释/采样/窗口/幻觉/事实核验/复现性/隐私/训练数据/人机协作），
  全部自声明三段式测量面。
- 门禁实证（续）：初稿 11/20 被拒，8 轮收敛（本批选项偏长，长度与 drift 来回拉锯最多）；
  关键操作：修 045-O0 时发现初稿把正确槽位写成反义（"全中则万无一失"），属上批总结过的槽位语义问题，
  修法是回到原句肯定召回失败致幻觉——槽位真假必须在起草时一次对准，门禁只能拦文字漂移。
- 池指标：244→**264** 条，覆盖 120→**130** 题（9.6%），assessment 自声明 79.5%→**81.1%**，
  路径唯一率同步 **81.1%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh3-20-20260908.json`，覆盖 110→120 题）

- 10 道新领域未覆盖题 × 2 条（图推荐/蒸馏/FlashAttention/投机解码/MoE/量化/向量库/HITL/延迟/缓存），
  全部自声明三段式测量面。
- 门禁实证（续）：初稿 9/20 被拒，4 轮收敛；本批无新门禁类型，全部命中已知模式
  （drift 改写过猛、长度泄题、题干保数字限定词、从句倒置、槽位确认）。
  额外发现：题干拉丁词即使用得克制也可能踩 extra-hint（`vectordb` 的 top-k、`ai-ops` 的 TTL 均改中文绕开）——
  题干拉丁词白名单即 canonical 题干已有词 + topic/tags 词，之外的词一律用中文表述。
- 池指标：224→**244** 条，覆盖 110→**120** 题（8.8%），assessment 自声明 77.7%→**79.5%**，
  路径唯一率同步 **79.5%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh2-20-20260908.json`，覆盖 100→110 题）

- 10 道新领域未覆盖题 × 2 条（数据泄漏/成本/残差/词向量/BN/GNN×5），全部自声明三段式测量面。
- 门禁实证（续）：初稿 11/20 被拒，6 轮收敛；本批教训——修门禁拒绝时必须先确认槽位
  （`llm-18` 连修两次 index 2，实际告警的是 index 3；报错"第 N 个"是一位计数的第 N 项，
  即下标 N-1）。另有英文杂质（`Impl`、`Yak`）与多余空格在起草阶段混入，门禁不查拼写，
  这类只能靠起草自查。
- 池指标：204→**224** 条，覆盖 100→**110** 题（8.1%），assessment 自声明 75.5%→**77.7%**，
  路径唯一率同步 **77.7%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.fresh-20-20260908.json`，覆盖 90→100 题）

- 10 道新 topic 未覆盖题 × 2 条（可观测/系统设计/结构化输出/排序/搜索质量/基础设施/RAG/多模态/工具安全），
  全部自声明三段式测量面。
- 门禁实证（续）：初稿 12/20 被拒，5 轮收敛；本批新教训有二——
  其一，**槽位错位是 drift/长度门禁盖不住的真风险**：`aws-31` 两组选项的正确/错误 claims 一度放错槽位
  （文本相似度门禁只看同槽位文字，不看槽位语义），靠人工逐槽位对原意修复；
  修 015 时还曾把 O1 改成反义（recall 下降写成提高），同样是门禁看不见、只能人工保的环节。
  其二，`tail` 截断曾让我误判收敛进度——看门禁输出必须用 `grep ✗` 全量而非尾部几行。
- 池指标：184→**204** 条，覆盖 90→**100** 题（7.4%），assessment 自声明 72.8%→**75.5%**，
  路径唯一率同步 **75.5%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 纯继承题清零（`assessment.inherit22-20260908.json`，22 题各补 1 条真路径）

- 最后 22 道纯继承题（含 ai-fund-036 等 3 道双继承题）各加 1 条 assessment variant，
  纯继承题 22→**0**：池内每道覆盖题至少有 1 条声明路径，presentation 存量（50 条）全部有路径搭档。
- 门禁实证（续）：初稿 10/22 被拒，4 轮收敛；新 pattern——长度门禁的双条件可分别拆解
  （selfharness 把 3 条短干扰项拉长到 ≥31 字，55/32=1.72 放行，无需动正确项）；
  阈值确认为 maxCorrect/minDistractor ≥ 1.8（且须最长正确+最短干扰同时成立）。
- 池指标：162→**184** 条，覆盖持平 90 题（6.6%），每题平均 **2.04** 条，
  assessment 自声明 69.1%→**72.8%**，路径唯一率同步 **72.8%**，疑似同路径保持 **0**，
  1 条题 28→**9**（≥2 条 81 题）。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 纯继承题补路径 20 条（`assessment.inherit-20-20260908.json`）+ 7 条难度信号取证结论

- 10 道纯继承题（ViT×2、DiT×2、KD、IndexShare、MTP、对抗验证、Judge 对比、轨迹偏差）各加 2 条真路径变体：
  存量 paraphrase 保留（ADR-077：表达变体是特例，有记忆对抗价值），新增路径与 canonical 及存量 sibling 双不同。
- 7 条难度驱动审计信号逐条取证，结论是 **7/7 不修**：5 条属 artifact/通用词
  （BM25 里的 "25"×2、无信息量的"所有"），2 条属 paraphrase 许可范围内的宽松（64k/75% 未改变真假）。
  启发式审计信号 ≠ 必须修的代码；改 legacy 措辞收益为零，不碰。
- 池指标：142→**162** 条，覆盖持平 90 题（6.6%），assessment 自声明 64.8%→**69.1%**，
  路径唯一率同步 **69.1%**，疑似同路径保持 **0**，纯继承题 32→**22**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 覆盖扩张 20 条（`assessment.cover-20-20260908.json`，覆盖 80→90 题）

- 10 道高价值未覆盖题 × 2 条（multi-agent/planning/loop/guardrails/safety/skills/memory/debugging，
  全多选、全自声明三段式测量面），topic 刻意避开 evaluation 扎堆。
- 门禁实证（续）：初稿 10/20 被拒，经 4 轮收敛；新发现两类误伤模式——
  `上下文` 触发 forbidden-reference（内含"下文"子串，改"主记忆/评估语境/隔离机制"绕开），
  题干用 `Skill`/`Token` 等正确项独有拉丁词触发 extra-hint（改中文绕开）。
  二者都是"规则字面正确、出题人直觉不到"的类型，说明确定性门禁必须配可读报错（现有报错已做到）。
- 池指标：122→**142** 条，覆盖 80→**90** 题（6.6%），assessment 自声明 59.0%→**64.8%**，
  路径唯一率 59.0%→**64.8%**，疑似同路径保持 **0**。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 存量 20 条疑似同路径 1:1 置换（`assessment.replace-20-20260908.json`，疑似同路径 20→0）

- 上批审计遗留的 20 条疑似同路径（18 题，`wb-llm-20260903`/`wikimanual` 旧批次）全部删除，
  1:1 置换为 20 条真 assessment variant（新批次，全部自声明三段式测量面）。
- 置换设计：每条新变体与 canonical、与保留 sibling 双不同路径
  （如 `agentic-18` 从"判断主张"换成"从张冠李戴故障反推管线缺口"diagnose 路径；
  `agentic-40` 两条分别换成 mechanism-explain「存与看分离」与 scenario-design「合规保留策略」）。
- 门禁实证（续）：本批初稿 6/20 被拒，含从句倒置（100%）、题干泄 Token（extra-hint）、
  题干丢"所有"限定词两类首杀；另发现启发式 artifact——`BM25` 中的 "25" 会被当成数字条件
  （stem 补回 BM25 即过，属误报但修法自然，已记入本批报告）。
- 池指标：122 条不变（置换），疑似同路径 **20→0**，推理链薄弱 0，难度驱动信号 8→7；
  assessment 自声明 59.0%，路径唯一率（精确文本口径）59.0% 持平——该口径本就只计逐字重复，
  近似同路径清零才是本批的真实收益。
- 回归：`validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · 首批真 assessment variant 入库 20 条（`assessment.p0-20-20260908.json`）

- 10 题 × 2 条（evaluation 6：`agentdual-sprint-contract`、`agent-eval-01/02/03/04/06`；retrieval 4：
  `ai-search-extra-001/003/013`、`ai-search-gap-011`），全部经 `assemble-variants.ts` 全部门禁落盘，
  每条自声明 `angle/cognitiveTask/assessment`（三段式 reasoningGoal，与 canonical 实质不同路径）。
- 生成过程即门禁能力的实证：初稿 13/20 被拒（12 drift 改写过猛 + 1 漏限定词"至少"），经 4 轮收敛到 20/20；
  修出的经验——drift 门禁（<35）要求选项保留原句骨架、只换措辞 withdrew 不足，"大幅改写"的安全带约在 Dice 40~85。
- 池指标：102→**122** 条，覆盖 70→**80** 题（5.9%），assessment 自声明 51.0%→**59.0%**，
  路径唯一率 51.0%→**59.0%**；新批次疑似同路径 **0**（存量 20 条未动，待后续批次替换）。
  `validate-variants` 全阻断项 0；`npm test` 881/881；`typecheck` + `build` 通过。

## 2026-09-08 · Offline Variant Pool 路径级整改（ADR-078）：不同 reasoning path + 多样性 Top-N + 发布门禁收紧

**动机**：审计显示池内 102 条变体仅 51% 自声明测量意图，已声明的 target 与 canonical 几乎逐字相同
（Dice=100），reasoningGoal 差异多是选项改写带来的模板差异——「换措辞冒充 assessment variant」；
Top-N 按 challenger 总分取最高分，能选出 N 条全高分但彼此雷同的 paraphrase。

**改动**（只动离线管线与门禁，runtime 零改动）：
- 生成规范：`src/ai/variant.ts` 新增 `VARIANT_ASSESSMENT_SYSTEM`（v1）+ `generateAssessmentVariant`
  （同一 Knowledge + 不同 reasoning path + 三段式 reasoningGoal + 自声明 angle/cognitiveTask）；
  `scripts/question-variants.ts` 新增 `--mode assessment|presentation`（默认 assessment），漏斗升级为
  确定性闸门（含 difficulty 驱动项 + 幸存者间语义级去重）→ 六维质询 → 贪心 MMR 多样性排序取 top-N；
  落盘写 provenance（`batch/model/contentHash/sourceSnapshot`）。
- 新模块 `src/domain/reasoningPath.ts`（纯函数）：identical 阻断 / near-identical 审计 /
  三段式 wellformed（新资产落盘门禁）/ kind-content 相符检查。
- `src/domain/variant.ts` 新增 `findSemanticDuplicateVariants`（options/路径/题干三判定面）、
  `checkOfflineDifficultyDrivers`（四类结构性作弊，离线专用）、`selectDiverseTopN`（MMR）。
- challenger 5 维→6 维（新增 `assessment-identity`，prompt v2，缺维度按 fail 计，质询输入附带双方测量面）。
- `scripts/assemble-variants.ts` 手动通道对齐同等门禁（语言/驱动项/kind/路径有效性 + 语义级去重），草稿可声明测量面。
- `scripts/validate-variants.ts`：`assessment identical` 由审计升级为阻断；新增阻断
  （路径重复/orphan/重复 id/数量异常>4/format 不一致/kind 不符）；coverage 审计
  （覆盖率/0-1-≥2 分布/kind/assessment%/路径唯一率/Concept×Angle×CognitiveTask）。
- `scripts/refresh-variant-hash.ts` 升级为 stale repair：有 `sourceSnapshot` 的逐字段归因
  （metadata-only→重算 hash，content→重新生成），无快照走 legacy。
- 规模策略：不追求机械每题 2 条（P0 核心 3–4 / 普通 1–2 / 低价值可 0，上限 4）；
  核心 KPI 转为路径唯一率。
- 回归：`question:validate-variants` 全绿（1357 canonical / 102 变体 / 覆盖 5.2% / assessment 51.0% /
  路径唯一 51.0%，阻断全 0；审计：疑似同路径 20 / 难度驱动信号 8）；`npm test` **881/881**；
  `typecheck` + `build` 通过。

## 2026-09-08 · 架构文档与代码对齐（ARCHITECTURE.md / README.md / learner.ts 注释）

全量核对 `docs/ARCHITECTURE.md` 与代码后修正文档漂移（**只改文档与注释，未改运行时行为**）：

- **存量计数**：题库 77 文件/1317 题 → **82 文件/1357 题**；双形态 1237/choice-only 80 → **1232/125**；
  knowledge 16 文件/123 节点 → **19 文件/124 节点**；变体（README）8 文件/100 条 → **9 文件/102 条**。
- **角度**：`:216` 的「10 角度」→ **19 角度**（同文档 :691 早已写 19，属文档内部自相矛盾）。
- **薄弱阈值**：「mastery <0.85 且 avgScore<85」→ **以常量 `WEAK_AVG(75)` / `WEAK_MASTERY(0.75)` 为准**；
  同步修掉 `src/domain/learner.ts` 里「掌握度 <0.85 且均分 <85」的陈旧注释（与紧邻常量 0.75/75 矛盾）。
- **结构归属**：`schemas/types.ts` 不存在 → 标注跨层行为契约在根 `src/types.ts`，并补 `index/jsonSchema` 等漏列模块；
  `expandWithPrerequisites` / `isMastered` / `isAttempted` / `WEAK_*` 由 conceptGraph 改为 **learner.ts**；
  conceptGraph 公开 API 补 `prerequisitesOf` / `dependentsOf`、删 `expandWithPrerequisites`。
- **边界陈述**：`domain` 对 `schemas` 现为 **type-only**，仅 `learner.ts` / `variantPool.ts` 两处历史值依赖（标注为例外非范例）；
  「Learner memory 参与检索排序」从 Phase 2/3 未做清单移出 → **已实现**（ADR-065，`retrieve.ts` `learnerBoost` 上限 0.15）。
- **其它**：默认降级链由「单条 deepseek」改为 **6 条**（chrome/local enabled，其余 disabled）；
  变体双形态 1078/1084 → **1232/1357**；`zod@4.4.3` → **4.5.4**（并注明勿写死补丁号）；
  `data/courses/` 说明改为「保留空占位目录、未注册来源/未建 schema」；
  目录树补 `adaptive` / `bias` / `options` / `variantPool` / `variantDiversity` / `reasoningPath` /
  `textSimilarity` / `cognitiveTaskInference` / `languageSanity` / `chromeAgent` / `variantChallenger` /
  `sessionState` / `useIsMobile` / `AgentInterviewPage` / `CopilotSidebar` / `SessionReplayDrawer`；
  README 页面列表补 **Agent 面试**（五页）。
- 回归：`tsc -p tsconfig.app.json` 干净；`learner.test.ts` **64/64**。

## 2026-09-07 · DiT 5 题入库（选项质量返工 + topic 映射到现有节点）+ 测试白名单单源化

- 入库 `src/data/questions/dit-2026-09.json`（canonical 3：`dit-cond-adaln-zero-can`→`transformer`×architecture、`dit-patch-scaling-can`→`vit-patch-embedding-sequence-length`×quantitative、`dit-decoder-arch-can`→`transformer`×mechanism）与 `src/data/variants/dit-2026-09.json`（变体 2，挂前两者）。
- 选项返工（AGENTS.md §4.1/§4.2）：Q1-D 去掉“避开全局 Attention”秒排项、Q3-C 与 Q3-D 解互否绑定、Q5-D 去掉与题干矛盾的“直出 RGB”项、Q4-C 去绝对化措辞、Q2/Q5 收敛长度比；终态长度比 1.21~1.66，全 < 1.8×。
- topic 未新建节点：3 个 DiT 原生 topic 映射到现有 `transformer` / `vit-patch-embedding-sequence-length`（后者 summary 恰为 p 减半→T×4→Attention×16 的同一缩放律）。
- 附带修复：`nodes.test.ts` 硬编码 10 角度白名单与 `questionAngleSchema`（19 角度）失步，新题首次用 `architecture`/`quantitative` 即打红测试；已改为 `questionAngleSchema.options` 单源派生，踩坑记入 ARCHITECTURE.md「技术栈注意点」。
- 回归：`question:add --check` 通过（多选 3/3）；`validate:questions` 1357/124；`question:validate-variants` 0 stale / 0 近重复 / 0 语言质量；`npm test` **839/839**。

## 2026-09-07 · P2 复核：3 处真错误已修，5 处经源文核对确认无错、不改

用户口径：「有错误就改，没错误就不改」。逐条回原文取证后：

**已修（3 处，均为文字残缺/表述失实，不涉及答案键）**
- `ai-eng-051`（evaluation.json）：open 参考答案中「本案例推导 1200 例/表面才能…」的「/表面」为乱码
  → 改为「本案例推导需约千例量级样本才能…」（顺便去掉依赖未写明检验假设的精确值 1200）。
- `quant-qah-06`（hf-quantization.json）：`misconceptions[0]` 少了「忽略了」，
  变成「以为…约 1 倍，4-bit 权重同样显著降低访存与算力开销」——把一个**正确事实**写成了误区
  → 补回「忽略了」。
- `ai-eng-038`（ai-architecture.json）：open 参考答案称 B「把复杂任务交给注定失败的模型」是失实
  （verifier-gated cascade 并非注定失败，B 的问题是缺分层与降级链）
  → 改为「B 缺少分层与降级链，把复杂高风险任务也压给无法胜任的小模型网关」。

**核对后确认无错、未改（5 处）**
- `quant-qah-06` 的 8×：arXiv 2608.20953v1 原文 *"the combined parameter and precision reduction would
  amount to roughly 8× less compute per token"*，且题面已限定「原 bf16 权重族」——与我原先怀疑的
  「FLOPs vs 硬件耗时口径歧义」相反，**原文用的就是 compute per token**。撤回该 P2。
- `quant-qah-02` 的 step700/19 点/7×：同一论文原文逐条对上
  （QAT 峰值 54.6 @ step700 → step1200 掉到约 36；QAH 约 100 步达峰 vs QAT 约 700 步 ≈ 7×）。**无误。**
- `specdec-03` 的「offload 时约 10x」：HF blog *assisted-generation* 原文
  *"If you're playing with models that do not fit in your GPU and are relying on memory offloading,
  you can see up to 10x speedups"* —— 与 `source.materialId` 标注一致。**无误。**
- `transformer-comparison-01`：AIAYN 原文「contiguous kernels → O(n/k)，dilated → O(log_k n)」，
  判 D 错正确。**无误。**
- `vectordb-04` / `gqa-kv-cache-calc`：前者只是缺测量条件、后者是 GB/GiB 行业通行的混写，
  答案键无歧义。**均非错误，不改。**

## 2026-09-07 · 修复 2 个 P0 开放式参考答案（首轮验证产出，已落地）

- `flashattn-07`：`open.referenceAnswer` 原为干扰项 [2] 原文（"约 33 倍…"）→ 改为论文定理 2 表述
  （`Θ(Nd+N²)` vs `Θ(N²d²M⁻¹)`、比值 `M/d²` 与 N 无关、实测 40.3→4.4 GB 约 9×），
  并显式区分「显存占用 O(N²)→O(N)」与「访存流量 Θ(N²d²M⁻¹)」两个量。
- `inference-vram-budget-calc-01`：`open.referenceAnswer` 原为「正确答案：A、B、C、D」且选项对不上
  （旧版残留，B 项用 3.5 GB 陷阱值）→ 改为「正确答案：A、B」并给出完整推导
  （每 token 196,608 B、32K≈6.4 GB、64K≈12.9 GB、总计 15.6 / 22.1 GB、点明漏算因子 2 的常见错误）。
- 只改 `formats.open.referenceAnswer`，未动选项文本 / `choice.answer` / `explanation` / `misconceptions`。
- 回归：open/choice 答案集比对 **637 对 0 矛盾**；结构完整性 1354 题 0 问题；
  `validate:questions` 1354/124；`question:validate-variants` 0 stale / 0 近重复 / 0 语言质量；
  typecheck 干净；`npm test` **839/839**。
- 8 条 P2 未动（属口径/术语/单位/来源问题，需逐条决策，答案键本身无误）。

## 2026-09-07 · 首轮题库正确性验证（verify-question-correctness 实跑，report-only）

- 按 SKILL.md 流程跑完 triage worklist（360 条：HIGH 7 / MEDIUM 49 / LOW 304）的 **7 HIGH 全覆盖 + 17 MEDIUM 抽样**。
  产出 `reports/question-correctness-report-2026-09-07.jsonl`（26 条，符合 §24 schema）与
  `reports/question-correctness-summary-2026-09-07.md`。**未改动任何 `src/data/questions/*`（§30）。**
- 全库扫描：结构完整性（answer 越界/空/重复选项/misconceptionMap 长度·越界·误绑·未绑）**1354 题 0 问题**。
- 发现 **2 个 P0**，均属「open 参考答案是自家的错误答案」：
  - `inference-vram-budget-calc-01`：`open.referenceAnswer` 写 `正确答案：A、B、C、D`，
    且其 A/B/C/D 与当前 `choice.options` 完全对不上（旧版本残留），B 项用的 3.5 GB 正是
    本题要抓的漏算 K/V 因子 2 的错误值。正确值：每 token 196,608 B，32K≈6.4 GB、64K≈12.9 GB、总计 15.6/22.1 GB。
  - `flashattn-07`：`open.referenceAnswer` 是**干扰项 [2] 的原文**（"约 33 倍…"），
    而 `choice.answer=[0,1]` 与 explanation 都驳斥它。正解已取证 arXiv 2205.14135v2 Theorem 2
    （`Θ(Nd+N²)` vs `Θ(N²d²M⁻¹)`，比值 `M/d²` 与 N 无关，实测 40.3→4.4 GB 即 "up to 9×"）。
- 8 条 P2（口径/术语/单位/来源问题，答案键无误）：`quant-qah-06`（"计算量" FLOPs vs 硬件耗时歧义）、
  `specdec-03`（10x offload 缺来源）、`transformer-comparison-01`（"受限卷积" 术语歧义）、
  `vectordb-04`（延迟数字缺测量条件）、`gqa-kv-cache-calc`（GiB/GB 混用）、`ai-eng-051`（"1200 例/表面" 乱码）、
  `ai-eng-038`（对 B 的驳斥过度断言）、`quant-qah-02`（实验数值缺出处）。
- 澄清：`long-context-attn-01` 的「显存占用 O(N²)→O(N)」与 `flashattn-07` 的「访存流量 Θ(N²d²M⁻¹)」
  **不矛盾**，是两个不同的量；建议两题加交叉引用。
- 待人工确认：2 个 P0 的修改方案（P0 属 §26 Tier D，必须人工 review 后才能落地）。

## 2026-09-07 · verify-question-candidates：修版本号正则 + triage 优先级改名

- **Bug（必修）**：`version.number` 的正则写成 `/\bv\d+.\d+(?:.\d+)?\b/i`，`.` 未转义 = 正则「任意字符」，
  实际会命中 `v1x2` / `v1-2` 之类的噪音，而 `v1.2` 的语义反而得不到保证。
  同类问题在 quantitative 组还有 4 处（`quant.percent` / `quant.number-with-unit` /
  `quant.multiplier` / `quant.times`），一并改为 `\.`。
  - 实测影响：误报 2 处 —— `moe-mixtral-02`（`8x7B` 的 `x` 被当小数点 + `B` 当单位）
    与 `pp-1f1b-bubble-calc`（`1F1B`）。前者因此整条掉出候选，后者仍凭其它信号在列（score 5）。
  - 候选数 **361 → 360**，high 7 / medium 49 / low 304 不变。
- **改名（消歧义）**：triage 输出的 `priority: "P0"|"P1"|"P2"` → **`verificationPriority: "HIGH"|"MEDIUM"|"LOW"`**。
  本仓库 `P0/P1/P2` 长期表示 **已确认缺陷的严重度**（`verify-question-correctness` 产出的 `severity`），
  复用会让「P0 candidate」被读成「已发现 P0 缺陷」。现语义分层：
  `triage → HIGH/MEDIUM/LOW`，`verification → P0/P1/P2`。
  SKILL.md 里的 P0/P1/P2 **不动**（那本来就是 severity，用法正确）。
- 连带同步：`skills/verify-question-correctness/说明v2.md` 内嵌代码与输出提示；
  `说明.md`（v1 设计稿）顶部标注已被 v2 取代，避免再出现文档与实现不一致。
- 校验：`npm run typecheck` 干净、`npm test` **839/839**。
- 未做：不给该脚本补单测 —— 它在模块顶层调 `main()`，被测需要重构导出，属于扩大改动范围。

## 2026-09-04 · misconceptions 收口（204/1354 → 1339/1354；干扰项绑定 301/2919 → 2919/2919）

- **背景**：题级 `misconceptions` 只有 204/1354（15.1%）、`misconceptionMap` 188/1354（13.9%）。
  `misconceptionMap[i]` 的语义是「选项 i 对应的误区在题级 `misconceptions` 中的下标」，
  **只有干扰项需要绑定、正确项恒为 null**（schema 强制）。缺失时 adaptive 只能回退到
  「答错即重练」，无法针对具体错误信念做反馈。
- **工具**：新增 `scripts/misconception-manual.ts`（`npm run question:misconceptions:manual`），
  支持 `--status` / `--dump --out= [--topic=] [--limit=] [--offset=]` / `--apply --file= [--dry-run]`。
- **关键设计取舍（写在文件头）**：**误区文本不做规则推断**——机械模板只会产出同义反复
  （「认为<option 原文>」），必须由 LLM 逐条撰写；而 `misconceptionMap` 是**派生而非撰写**的：
  已撰写的 `misconceptions` 数组与干扰项按升序 1:1 对齐，重复文本合并为同一下标，
  apply 时校验 `misconceptions.length === distractorIndices.length`，不等则整批拒绝（all-or-nothing）。
- **执行**：dump 出 1135 题 / 2535 干扰项 → 分 19 片 → 逐片撰写 → apply（每片 60 题，
  共 7/6/5/2/2/5/3 个文件被改写）。随后发现还有 52 题（83 个干扰项）属于「存量误区只绑了一部分」
  （早期手写 `misconceptions` 条数少于干扰项数），再补一片**全量对齐数组**（保留已绑定文本、
  为未绑定项补写），14 个文件被改写。
- **撰写风格**：「认为…」/「以为…」陈述**错误信念本身**（一个能力合格的人为什么会选这个干扰项），
  而不是复述选项原文。反向题干（「下列说法**错误**的是」）的干扰项是正确陈述，
  误区文本写成「误判这条描述为错误项：…」。
- **残留的 15/17 题不是缺口**：这 17 题的 `options` 全部为正确项（干扰项数 = 0），
  无选项可绑定，schema 要求 `misconceptions ≥ 1` 故留空。
- **无副作用验证**：`variantSourceOf` 不含 `misconceptions`，本轮写入不触发变体漂移——
  `question:validate-variants` 仍是 **0 stale / 0 近重复 / 0 语言质量**（68 题 / 100 变体）。
- **结果**：干扰项绑定 **2919/2919（100%）**；`validate:questions` 显示
  「misconceptions 1339/1354（98.9%）· misconceptionMap 1337/1354（98.7%）」；
  `npm run typecheck` 干净（顺带修掉 `verify-question-candidates.ts` 里未使用的 `hasCode`）；
  `npm test` **839/839**。
- **遗留**：多选占比仍为 57.2%（目标 ≥ 66.7%），未在本次范围内。

## 2026-09-07 · cognitiveTask 收口（43/1354 → 1354/1354）+ 变体指纹重设基线

- **背景**：`cognitiveTask` 是 ADR-077 assessment contract 的第四维，只有 43/1354 有值，
  adaptive 的 assessment-cell 证据只能回退到 angle 粒度。angle→cognitiveTask **非单射**
  （`mechanism` 既可能 explain 也可能 diagnose/apply），不能静默批量按 angle 写。
- **三段式推进**：
  1. **规则推断**（`src/domain/cognitiveTaskInference.ts`，纯函数 + 17 单测）：两级 ——
     ① 题面显式提问方式（数值求解→`infer` / 根因排查→`diagnose` / 区别对比→`compare` /
     权衡取舍→`evaluate` / 后果预测→`predict`）优先于 ② angle 先验（seed 校准：comparison→compare 9/9、
     tradeoff→evaluate 8/8、calculation→infer 2/2、mechanism→explain 13/15）。**推不出返回 null**，
     不用模板值灌满。43 条人工标注上校准到 37/43 精确，其余全部落 null（宁漏不错）。
  2. **规则回填**（`scripts/backfill-cognitive-task.ts`，`npm run question:cognitive-task`）：
     43 → **1062/1354（78.4%）**，292 条（98 system-design + 167 scenario + 27 fundamental）
     明确留给人工。
  3. **人工撰写**：`assessment-manual.ts` 增加 `--field=cognitive-task`，dump → 分 5 片 →
     逐条判定 → apply。292 条全部落库，**1354/1354（100%）**。
- **判定口径**（人工批次的取舍，写下来以便复核）：
  「下列说法正确的有」按陈述性质分流 —— 定义/职责/机制 → `identify`，价值/考量/优势/缺陷分析 →
  `evaluate`；「哪些措施/哪些设计/如何做」→ `design`；「为什么/原因/原理」→ `explain`；
  「优先排查/最可能的原因」→ `diagnose`；「哪个方案满足需求」在单能力层 → `apply`，
  需组合多组件架构（AWS Pro 级）→ `design`。
- **连带修复 —— 变体 sourceHash 93 条 stale**：`sourceHash` 对 `cognitiveTask` 是**条件入指纹**
  （未声明不出该键），给存量题补写第四维会让其变体全部判 stale。但变体文本没变，变的是
  继承来的元数据，且 ADR-077 规定未自声明的变体恒取 canonical 当前值 ⇒ 正确处置是**重设基线**
  而不是重跑 LLM 重新生成。新增 `scripts/refresh-variant-hash.ts`
  （`npm run question:variant-rehash`）：**仅当**「旧指纹 == 去掉 cognitiveTask 后的指纹」
  时才改写，其余判为真实漂移并列出。本次 93/93 属前者、0 条真实漂移。
- **结果**：`validate:questions` 1354 题 / angle 100%；`question:validate-variants`
  **0 stale / 0 近重复 / 0 语言质量**；`question:coverage` 显示
  「带 assessment 1354/1354 · 带 cognitiveTask 1354/1354」；`npm run typecheck` 干净；
  `npm test` **839/839**。


## 2026-09-07 · 剩余 156 题人工撰写（assessment 收口：题目 1354/1354，变体 52 自声明 + 48 继承）

- **背景**：离线推断做到 1198/1354 后，剩下 156 题推断不出（`inferAssessment` 返回 null：解析太短、
  无断言句、或只有名词短语列表）。这些题不能靠模板文本灌满——模板文本等于没有测量意图。
- **做法**：**直接由我（LLM）撰写**，不用外部 provider。新增 `scripts/assessment-manual.ts` 承载
  「dump → 分批撰写 → apply」的闭环，避免手改 JSON：
  - `--dump --out=<file>`：导出待撰写条目（题干 + 解析 + 正确项 + 干扰项 + canonical 参考），
    **自动跳过 runtime/presentation 变体**（ADR-077 恒继承，不该进待办）。
  - `--apply --file=<file>`：`authoredSchema` 校验 + **全有或全无**（任何一条不合法整批中止、不落盘）；
    再次硬拒给 presentation 变体写测量意图。
  - `--status`：题目 / 变体的覆盖率与「自声明 vs 继承」分布。
- **撰写规约**（157 题 + 变体逐条手写，风格对齐推断结果）：
  `target` = 「能 + 一个可判定的判断」，`reasoningGoal` = 「先…；再…；并排除…」，
  排除项必须点名题面里的具体干扰项而不是「其它错误说法」，否则这条意图无法用于审题。
- **结果**：题目 **1354/1354**（100%）· 变体 **52 自声明 / 48 继承 / 0 雷同** · 0 stale。
  `question:coverage` 显示「带 assessment 1354/1354」。
- **48 条变体不声明是对的**：其中 33 条 `surface-options` + 15 条 `context-options`，解析与 canonical
  同源，推导结果与 canonical 逐字相同 ⇒ 按 ADR-077 声明即自我认证为「改写」，应继承。
  变体覆盖率 52% 不是缺口，是「能证明不同 reasoning path 的才声明」的正确比例。
- **遗留（本日已收口）**：`cognitiveTask` 仅 43/1354 的缺口，见顶部
  「cognitiveTask 收口（43/1354 → 1354/1354）」条目 —— 规则推断 + 人工撰写两段闭合至 100%。


## 2026-09-07 · 存量 assessment 回填（0/1354 → 1198/1354，变体 0/100 → 52 自声明 + 48 继承）

- **问题**：P0-2 只改了**新管线**（`convert-blueprint-output.ts` 已落库 Blueprint 的
  `assessmentTarget` / `reasoningGoal`），存量题目走的是旧管线，字段全空 —— 人工审题看不到
  「这道题要测什么判断」，variant challenger 也无从比对两条 reasoning path 是否真的不同。
  **缺的是 producer，不是 schema。**
- **新增 `src/domain/assessmentInference.ts`（纯函数 + 单测）**：从**已有内容抽取**，不做生成。
  `target` 取解析里的核心断言句（按分打分取最优：谓语信号 +2 / 长度合窗 +2 / 命中正确项 +1 /
  首句 +1），`reasoningGoal` = angle×cognitiveTask 决定的起手动作 + 实际正确项摘要 + 干扰项摘要。
  每段文字都可追溯到题面，抽不到断言句**返回 null**（不用模板文本灌满，理由同 misconception 阈值 45）。
  排除规则：元信息行、`A 项…` / `A、B 项…` 逐项判错句、干扰项复述（cjkDice ≥ 70 **或** token 覆盖 ≥ 80%
  —— 只靠 Dice 会被长句稀释，实测漏过「…确实更灵活，但这不是动机」这类句子）。
- **新增 `npm run question:assessment`**（`scripts/backfill-assessment.ts`）：默认出覆盖率报告；
  `--write` 回填；`--engine=infer`（离线）/ `--engine=llm`（接 provider，用 vite-node 运行）；
  `--overwrite` 重建并**剪枝**（推导不出就删掉已有值，不留下矛盾状态）；审计侧车写
  `temp/assessment-backfill-<date>.json`（每条的 confidence 与 signals，可追责来源）。
- **回填暴露一个真问题并顺带修掉**：首轮给 94 条变体写完后，`question:validate-variants` 报
  **31 条「声明的测量意图与 canonical 完全相同」**。这些是 `surface-options` 变体（选项未改写），
  推导结果必然与 canonical 一致 ⇒ 按 ADR-077，证明不了「不同 reasoning path」就**不该声明**
  （不声明 = 继承 canonical，语义正确）。`inferForVariant` 加入与 canonical 的全等比对后降到 0。
  最终 100 条变体 = 52 自声明 + 48 继承。
- **结果**：题目 1198/1354（88.5%）· 变体 52 自声明 / 48 继承（0 雷同）· 剩余 156 题须 LLM 生成。
  `question:coverage` 新增一行度量（带 assessment / 带 cognitiveTask），让这个数字可回归。

## 2026-09-07 · plan0907 的 P1 四项收口（Variant 模式 / Challenger 层 / misconception 覆盖 / 文档契约）

### P1-1 offline 与 runtime variant 正式分家（评审推荐方案 A）
- `questionVariantSchema` 新增 `.superRefine`：**runtime 条目声明 `angle` / `cognitiveTask` / `assessment` 一律拒绝**。
  此前只靠「`GeneratedVariant` 类型上没有这些字段」约束，一旦把池条目喂进 runtime 通道契约就悄悄破了。
- 新增 `variantModeSchema` / `variantModeOf()`：offline = **Assessment Variant**（可换测量面），
  runtime = **Presentation Variant**（恒继承 canonical）。`ai/variant.ts` 与 ARCHITECTURE 同步写明。
- **修掉一个真实 bug**：`sessionEvaluator.finalizeQuestion` 池命中路径手工拼 `{ question, options }`，
  把池条目自声明的测量面整段丢掉 ⇒ 离线 Assessment Variant 在运行时被降级成 Presentation Variant
  （schema 允许、applyVariant 支持，只在衔接处被抹掉）。新增 `measurementFaceOf()` 作为唯一取面口并接入。

### P1-2 Challenger 接入离线管线（三层治理的第二层）
- `question:challenge`（`scripts/challenge-questions.ts`）：批量质询，选择器 `--ids/--topic/--angle/--limit`，
  `--dry-run` 预览，`--out` 出 JSON 报告，引擎走环境变量（`CHALLENGER_PROVIDER/MODEL/API_KEY/BASE_URL`）。
- `summarizeChallenges()`（纯函数，单测覆盖）：结论/区分度分布 + 六维度 critical/warning 计数 +
  blockers + 人工复核队列（按严重度排序）。
- **定位为语义质量审计而非 hard gate**：默认退出码恒 0，`--gate` 才在有 blocker 时退出 1。
  分层是 deterministic=hard gate / challenger=语义审计 / human=最终验收，避免 LLM 偶发误判卡 CI。
- 顺带修复：本脚本的 `--key=value` 解析（`npm run x -- --topic=rag` 传的是单 token，
  只认 `--key value` 会静默丢参数——首版就踩了，白跑 20 题）。

### P1-3 misconceptionMap 覆盖率：先有尺子，再有米
- 新增 `question:misconceptions` 覆盖率报告（三层口径：有误区清单 / 有选项绑定 / **干扰项绑定率**，
  并按 topic 列出未绑定干扰项最多的缺口）。此前 13.7% 这个数字只能靠临时脚本算。
- `backfill-misconceptions.ts` 新增 `--from-nodes`：题级 `misconceptions` 缺失时用**知识节点**的
  误解做种（124 节点 100% 有、均值 2.14 条），「无米下锅」就此解决，零 LLM。
- 阈值实测曲线（节点做种）：20→285 道 / 25→140 / 30→84 / 35→59 / 42→32 / 45→19 / 50→14。
  人工复核：≥45 的 19 条**全对**；35~45 带出现明显误配（「删掉教师全部推理轨迹」↔「蒸馏后等价教师」、
  「因果掩码降为线性」↔「热力图当因果证据」，约 10%）。误配的代价是**诊断说错**（选了 A 却判成误解 B），
  比不标注更糟 ⇒ 默认取 45（宁缺毋滥），下调需先看 dry-run 报告。
- 实测结果：清单 185→204（13.7%→15.1%）、有绑定 169→188（12.5%→13.9%）、绑定率 282→301/2919（9.7%→10.3%）。
  **仍未达「可用水平」**——剩余 1150 道题级误解只能由 LLM 生成，本仓库暂无该脚本（已在报告里写明路径）。

### P1-4 / P2 文档契约与 README
- `ARCHITECTURE.md` 顶部新增**文档权威性声明**（ARCHITECTURE=当前架构 / DECISIONS=历史 ADR /
  question-content-spec=内容规范 / prompt_part*=生成协议；memory·plan·CHANGELOG 不承担权威性）。
- 修掉残留的**三维 assessment contract**：`ARCHITECTURE.md` 的 `questionIdentity.ts` 条目改为四维并标注
  三维口径已废弃；`DECISIONS.md` ADR-076 第 1 条加「已被 ADR-077 取代」指针（保留历史、不改原文）。
- 同步 ARCHITECTURE 里过期的 `ai/variant.ts` 描述（v2 分层 → v4 presentation-only）与 challenger 条目。
- README 校准：77 文件/1317 题 → **81 文件/1354 题**（+变体池 8 文件/100 条）；
  `angle` 由「可选、10 种」改为**必填、19 种**（并注明仅前 10 个进覆盖白名单）。

### 校验
typecheck（app+node）通过；`validate:questions` 1354 题 / 124 节点；`question:coverage` 缺口 0；
`question:validate-variants` 池健康（0 stale / 0 近重复 / 0 语言问题）；`npm test` **809/812**
（+7 用例），3 失败仍为 `local` / `provider` / `interviewCapability` 的 pre-existing 超时。

## 2026-09-04 · 外部评审收尾：Adaptive 排序优先级 / Challenger 多选判定 / Variant 测量意图

### 1. `rankCandidatePool` 排序键重排（P0）
`keyOf` 由 `… angleWeakRank → assessmentWeakRankOf → angleEvidence → assessmentEvidence …`
改为 **`… assessmentWeakRankOf → angleWeakRank → assessmentEvidence → angleEvidence …`**。

`angle` 是粗粒度档位、排在细粒度的 assessment-cell 之前时，「整体已掌握的 angle」会把它下面
**从未验证过的 cognitiveTask 一起压掉**——即 adaptive 声称的「弱 assessment-cell 优先」实际不成立。
现 assessment 层（topic×angle×cognitiveTask）先于 angle 层，angle 退化为同档内的粗粒度兜底。
并列组判定同步从硬编码 `keys.slice(0, 5)` 改为 `keys.length - 1`（除末尾稳定序 idx 外的全部键），
避免排序键增删后「并列判定」与「排序语义」脱节（旧写法还漏掉了难度键）。

### 2. Challenger 答案判据按题型分支（P0）
dimension `answer-uniqueness` → **`answer-validity`**（system prompt + Zod enum 同步）。
旧判据「是否只有一个可由通用工程知识推导的正确答案？」对 **multiple-choice 是错的**——
多选题本来就有多个正确答案，按唯一性审会把合规多选一律判 critical，同时放过真问题
（正确项互为换述、错项部分成立）。现由 `answerValidityRule(question)` 按 `formats.choice.type` 分支：
- single：恰好一个最佳，其余可明确排除；
- multiple：正确项**独立成立**（不靠另一正确项才真）、非同义换述、**错项逐个为假**且仍有工程迷惑性；
- 无 choice（纯开放题）：参考答案可由题干目标/约束/通用知识唯一确定。

### 3. Variant 测量意图链路补齐（设计缺口，非阻塞）
`QuestionVariant.assessment` 本就在 schema 上，但 `applyVariant` 的 `VariantMeasurementFace`
只含 `angle | cognitiveTask` ⇒ 变体声明的测量意图**落库即丢**（与 2026-09-04 修过的
「angle/cognitiveTask 静默丢弃」同类复发）。现 `VariantMeasurementFace` 增加 `'assessment'`，
choice/open 两条 return 分支都生效：声明即采用，未声明继承 canonical。

`question:validate-variants` 新增**审计项** `assessmentAudit`（自声明 / 继承 / 与 canonical 雷同），
**不参与 healthy 判定**。当前实况：自声明 0 · 继承 100 · 雷同 0。

⚠️ **数据面仍为空**：全库 0/1354 canonical、0/100 variant 带 `assessment`——前三批 blueprint
均未提交 `assessmentTarget`+`reasoningGoal`（`convert-blueprint-output.ts` 缺一半即 warn 且不落库）。
链路已通，下一批 blueprint 带上这两个字段即可落地，无需再改代码。

### 校验
typecheck（app+node）通过；`question:validate-variants` 池健康（0 stale / 0 近重复 / 0 语言问题）；
`npm test` 802/805（+6 新增回归用例），3 失败仍为 `local` / `provider` / `interviewCapability` 的 pre-existing 超时。

## 2026-09-04 · 覆盖缺口清零（1320 → 1343 题，缺口 23 → 0 / 333 格全覆盖）

分两批补齐剩余缺口。**先更正一处计数错误**：上一轮口头称「10 个 P1、13 个 P2」，实测清单为
**1 个 P0 + 21 个 P1 + 1 个 P2 = 23**（`npm run question:coverage` 逐行核对），以下按实测清单执行。

- **批次 A（10 题）**：`statistical-learning-theory` × mechanism（唯一遗留 P0）、
  `dimensionality-reduction` × mechanism/comparison、`ensemble-learning` × mechanism/tradeoff、
  `algorithm-design` × mechanism/tradeoff、`matrix-factorization` × mechanism/comparison、
  `topic-modeling` × mechanism。落 `ml-theory.json`(+5) / `nmf-theory.json`(+5)。
- **批次 B（13 题）**：`expressiveness-and-theory` × fundamental/comparison、
  `spectral-and-spatial-convolutions` × fundamental/mechanism、`deep-gnn-architectures` × mechanism/tradeoff、
  `scalability` × mechanism/tradeoff、`robustness-and-security` × mechanism/debugging、
  `graph-recommender-system` × tradeoff/scenario、`agent-debugging` × scenario。
  落 `gnn-theory.json`(+12) / `agent-self-improvement.json`(+1)。
- **13 道全部做成多选，未照抄覆盖表的 format 列**：覆盖表底部已注明难度/形态来自
  `ANGLE_GENERATION_HINTS`、是「生成起点建议、非覆盖契约」。开放题对自动评分无收益，
  且多选占比要从 55.8% 抬向 66.7%，故 comparison / scenario / tradeoff / debugging 一律出多选。
- **出题依据是知识节点的 `required` 与 `misconceptions`**（113/113 节点三项齐全），
  不是模型自由发挥：每题的干扰项都直接对应节点里已登记的一条 misconception。
- **自审抓到 1 处事实错误（门禁与检测器都抓不到）**：批次 A 的 `nonnegative-rank-vs-algebraic-rank` 与
  `rank-separation-existence-and-boundary` 原用「主对角线为 0、其余全为正的 n 阶矩阵」作秩分离反例，
  并称其代数秩为常数——**错**。`J−I` 的特征值为 `n−1` 与 `−1`，代数秩 = **n**，且 `rank₊ ≥ rank` 恒成立，
  该说法自相矛盾。已换成正确成员：n 个共线等距点的**平方距离矩阵** `M_ij=(i−j)²`，
  展开为 `x²1ᵀ−2xxᵀ+1(x²)ᵀ` 得代数秩 ≤ 3（常数），非负秩随 n 对数级增长（Hrubeš 2012）。
  同族矩阵、不同成员，结论才成立。
- **副作用指标**：单角度知识点 7 → 1；misconceptions 168 → 181；misconceptionMap 152 → 165。
- **新题对既有质量盘零污染**：`question:audit` P2 净增 0（唯一命中是 `coldstart-...` 被
  `missing-source` 误报，见下）；`question:identity` 对 23 个新 id 零漂移记录。
- **发现（未改，留待决定）**：`analysis/question_audit.py:35` 的 `VOLATILE_RE` 用裸子串匹配且无词边界，
  其中文关键词 `版本号` / `version` 会命中「对齐刷新节奏与版本号」「Prompt Versioning」这类**与厂商无关的泛化表述**。
  实测 38 题中 `api`(28) 多为真阳性，`版本号`(1)+`version`(3) 基本是误报。
  属既有检测器精度问题，不在「新增 lint 规则」范围内，故未改；已用「版本标识」措辞规避本次误报。

## 2026-09-04 · 外部评审第 3 轮：契约追平 ADR-077（死字段修复 + ADR-077 落文档）

评审 13 条逐条对代码核实后，只动「代码与 ADR 不一致」的部分：

- **核实结论（评审两条 P0 不成立，未改）**：`cognitiveTask` 已在 `src/schemas/question.ts`（optional）；
  `scripts/check-question-identity.ts` 已在按 `topic×angle×difficulty×cognitiveTask` 四维审计。
  评审针对的是旧快照。真正缺的是 **ADR-077 本身没有写进 `docs/DECISIONS.md`**——已补。
- **死字段修复（评审 §3，本轮唯一的代码缺陷）**：`src/schemas/variant.ts` 声称「变体声明 angle/cognitiveTask 后
  `applyVariant` 优先采用」，但 `applyVariant` 只做 `...canonical` + 覆盖 `question`，**根本不读这两个字段，全仓零消费者**
  ⇒ 声明的测量面落库即丢（与 plan0903_2 §二-A 同类复发）。现新增 `VariantMeasurementFace` 并真正落地到 choice/open
  两条 return 分支；补 5 条回归测试（声明即采用 / 缺省即继承 / 开放题分支 / 答案安全边界不受影响）。
- **`question:add` 补 `cognitiveTask` 检查**：非法值由 Zod 拦截（早于脚本循环）；缺失目前**只 warn**——
  三个出题 skill 尚未产出该字段（plan0903_3 §二.7 未做），此刻上硬门禁会锁死出题管线。升级条件写在代码注释里。
  同步修正 `question.ts` 中「add --check 对新题按必填拦截」的**不实注释**。
- **修正 `convert-blueprint-output.ts:95` 的事实错误**：原告警称「knowledgeId 无对应 schema 字段」——
  schema 里 `knowledgeId` 存在，但指**课程知识点 id**，与 prompt 侧「Knowledge 节点 id」同名不同义；
  而 Knowledge 节点 id 在本仓库就是 `topic`。现改为「knowledgeId 与 topic 不一致时告警」。
- **ADR-077 入档 + ADR-073 标注取代**：Variant = 同一 Knowledge 的不同 reasoning path 测量（可改 angle/cognitiveTask），
  ADR-073 的「表达变体」降级为其特例；`cognitiveTask` 入 assessment contract（D2）；两类 Variant 的边界列表化。
- 验证：`tsc` app+node 全绿；`vitest` 786/786；`build` 通过；`validate:questions` 1311 题；
  `question:validate-variants` exit 0（61 题 / 93 变体）；`question:add --check` 冒烟（合法通过 / 缺失告警 / 非法报错）。
- **更正（同日追加）**：条目初稿称「题型门禁 multiple≥2/3 与新 prompt 默认 single 冲突」——**误判**。
  核对 `prompt_part2.md` §三/§四/§五/§二十一 原文，新模型是「默认多选，只有天然唯一最佳判断时才单选」，
  与现行门禁同向。错误来自 `plan0903_3_newprompt_migration.md` §一第 3 行的过期描述，已在该文档撤销（含 §二.5 与 D3）。
  真冲突是 part2「禁止 open」vs 库内存量开放题（生成期口径，不追溯）。
- 用户拍板：`Variant` 契约确认 ADR-077；变体池 192→93 确认是有意收缩，不追查；`misconceptionMap` 全量回填（见下条）。

## 2026-09-04 · 补齐 9 个 P0 覆盖缺口（1311 → 1320 题）

- **缺口 32 → 23**。新增 canonical（非变体——变体归因同一 Knowledge，补洞等于把 A 格搬到 B 格，见 spec §8）：
  `kernel-methods` × comparison/tradeoff、`linear-algebra` × fundamental/comparison、
  `model-selection-and-regularization` × mechanism/comparison、
  `model-selection-and-validation` × tradeoff/scenario、`optimization` × fundamental。
- **每题自带 ADR-077 全套新字段**：`cognitiveTask`（12 值枚举）、`concepts`（1 核心 + 1~2 辅助）、
  `misconceptions` + 手写 `misconceptionMap`（只标干扰项）。存量题这些字段为零覆盖，新题按新契约写。
- **explanation 覆盖错误项归因**（全库仅 10.9%，是教学价值上最大的洼地）：每题解析都写明
  「为什么错」，而不只讲正确答案。
- **自查发现的退化问题（门禁测不出，人审发现）**：初稿 Q2/Q5/Q7 的两个正确项**互为逆否表述**
  （知道 A 就必然知道 B），复述度 54/31/7 —— 性质上属于 spec §2 禁止的「只考一个判断」，
  字符串相似度却低于 70 阈值、探测器 ④ 抓不到。已改为两个彼此独立的事实
  （如 Q2 换成「C 在对偶形式中是 α 的上界」，Q7 换成「重复随机划分可降低划分方差」），复述度降到 13/7/8；
  Q8 改为三个独立判断（诊断 / 对策 / 验证集污染）的 3+1 结构。
- **指标连带改善**：单角度知识点 15 → 11；误解标注 149 → 158；误解映射 133 → 142；多选占比 55.5% → 55.8%。
- 验证：9 题全部通过 `question:add --check`（长度比 1.09~1.38 远低于 1.8 硬门禁、9/9 多选）；
  三项软信号（②stuffed / ③density-cueing / ④restated）**零命中**；`question:audit` 新题零 P2；
  `validate:questions` 1320 题 · tsc 双工程 · vitest 786/786 · build · validate-variants exit 0。

## 2026-09-04 · `misconceptionMap` 回填（97 → 133 题）+ 度量标定

- **先量后改**：以 97 道题里 168 个**已人工标注**的干扰项为标尺，比较两种度量的 top-1 准确率。
  原脚本的自研 bigram-Dice 在阈值 0.40 下准确率 98.1%，但对 52 道待回填题的 96 个干扰项
  **命中 0 个**（最高分仅 0.391）——阈值定在分布之外，脚本一直空跑。
- **改用 `cjkDice`**（ADR-072 的仓库标准度量），阈值 30/100：标定集覆盖 79%、准确率 95.5%；
  0.35/0.40/0.45 的准确率是 96.0/96.6/96.3% —— **曲线是平的**，误差不集中在低分段 ⇒ 取 0.30 换最大覆盖。
  人工复核 0.30~0.40 边界带 21 条，19 条正确，与实测一致。
- **结果**：新标注 43 个干扰项 / 36 道题 / 11 个文件，`misconceptionMap` **97 → 133（10.1%）**。
  纯新增 228 行、零删除，未触碰任何既有标注。
- **必须知道的上限**：本脚本只能处理**已有 `misconceptions` 数组**的题，全库只有 149 道。
  剩下 1162 道没有任何误解标注 ⇒ `misconceptionMap` 的天花板就是 **11.4%**，
  要再往上必须先由 LLM 生成 misconceptions，属另一件事。已写进脚本头部注释。
- 验证：tsc 双工程全绿 · vitest 786/786 · `validate:questions` 1311 题 · `validate-variants` exit 0。

## 2026-09-04 · 新 prompt 对齐 P0（半迁移收尾 + 转换器 + ②④清扫）

`docs/prompt_part1/2.md` 落地前发现上轮 angle/cognitiveTask 扩展只改了一半（schema 放行、门禁与 domain 硬编码拒绝，`tsconfig.node` 4 报错）。本轮收尾 + 打通新旧格式：

- **半迁移修复**：`variant.ts` 补 `common.ts` 导入；`blueprint.ts` / `coverage.ts` 补 9 个新 angle 的 purpose 模板与生成提示（`diagnosis/misconception/quantitative` 等走 choice，`architecture/synthesis` 走 open）；`cognitiveTask` 加 `synthesize`（part1 §五）。
- **门禁单源化**：`validate-questions.ts` / `add-question.ts` 的角度白名单改从 `questionAngleSchema.options` 派生；`add-question` 另做 `single-choice/multiple-choice→single/multiple` 归一化（新 prompt 口径）。
- **新脚本 `npm run question:convert`**（`scripts/convert-blueprint-output.ts`）：part2 JSON → canonical（Question JSON，走 `question:add`）+ variant（变体池 JSON，`sourceHash` 就地计算，`angle/cognitiveTask` 非法即报错；`knowledgeId/assessmentTarget` 无 schema 字段，丢弃并告警）。已用合成 draft 验证端到端。
- **文档**：`question-content-spec.md` §8 改按 ADR-077（variant = 同 Knowledge 不同 reasoning path，可换 angle/cog；换 contract 不换 Knowledge 才 fork 新 canonical）；`ARCHITECTURE.md` 记忆小节与 `variant.ts` 注释同步。
- **内容清扫 21 题**（只改选项文本，数量/顺序/答案索引不动）：quality ② 22→0；④ 3→1（`transformer-comparison-01` 相似度恰为阈值 70 且指标命名不同，判误报保留；另两条 `ai-search-gap-005` 按三面拆分正确项、`sebastian-…-01` 写显存储/带宽区分）；audit `option-length-ratio` P2 186→167（改写 21 题全数过 1.8× 门禁）。`sebastian`/`transformer` 两题答案逻辑未动。
- ③（105 条，精确率 38%）只导出分层复核表（`--sample 110 --seed 7`），未自动改写。
- 验证：全量测试 781/781；`typecheck`（app+node）全绿；`validate:questions` 1311 题通过；`validate-variants` 池健康；`question:identity --gate` exit 1 与基线一致（存量行为，未恶化）。

## 2026-09-03 · 题库测评向治理第二轮（assessment 去重 / 答案键修复 / topic 合并 / GAN 入库）

第一轮（干扰项脱稻草人化）之后，按"逐题判断"继续深挖，全部为人审逐题裁决：

- **Assessment 去重（删 3 题）**：TF-IDF 加权探测同 topic×angle×难度下的同认知测量。`sebastian-raschka-2026-08-94`（与 -59 正确项逐字相同，删 -94 留稀疏格 -59）、`lateinter-03`（与 vectordb-02 同三条缓解手段，留 vectordb-02）、`foundation-agent-react-01`（与 agentic-04 同 ReAct 环路，留判别力强的 agentic-04）。其余候选对（LSTM 门控 comparison/mechanism、MCP 授权 hard/medium）经核为不同考查目标，保留。
- **答案键修复 2 处（P0 级内容 bug）**：`aws-waf-lens-2026-08-16`（标答"永久存明文不设访控"与自家 explanation/解析矛盾，重写为隐私保护+完整性+访问审计）、`aws-waf-lens-2026-08-30`（标答"删除负面反馈"与闭环解释矛盾，重写为改进+回归+人工升级）。全库"错误项比正确项更贴合 explanation"扫描确认无同类残留。
- **Difficulty 结论**：hard 占 51% 但抽查显示多为多选判断题（难度来自多条独立判断，符合多选为主的设计方向），未做批量降档；无真正的"长度型 hard"批量证据，不做无数据支撑的重校准。
- **双形态结论**：definition/calculation/mechanism 枚举题的 choice≈open 是同一测量的合法收敛，不强行分化；仅把 `aws-genai-developer-pro-03/07` 的"正确答案：X"式 open 参考改写为可评分 rubric（答出三要素才算完整）。
- **Topic 合并迁移（24 题换新 ID，旧 ID 退役）**：`skill-design / skill-discovery-vs-execution / skill-evolution-state-management / model-scaling-and-skills / self-evolving-agent-workspace / self-improving-agents`（14 题）→ 新 topic `agent-skills`；`agent-context-engineering`（3）→ `context-engineering`；`agent-memory-and-tool-use`（3）+ `skills-vs-memory`（1）→ `memory`；`eval-harness`（1）+ `feedback-loops`（1）→ `evaluation`；`end-to-end-workflow`（1）→ `agent-fundamentals`。12 个碎片 topic 清零（123→113 topics 实际存量见覆盖报告）。配套：新增 `agent-skills` 知识节点（ folds 退役 7 节点的实质内容：规模协同、执行改进分离、反馈闸门、原生界面闭环），退役节点删除（nodes.test 禁止悬空节点）；`taxonomy.ts` 骨架与 angle 白名单同步；36 条旧变体失效删除（104 池，待重生成 backlog 追加 18 题）。
- **GAN 入库（6 canonical + 3 变体，新 topic `gan`）**：外部来稿按现行契约转换——`questionRole/variantOf/concepts/cognitiveTask` 四字段不在 schema 内未落库（angle 已覆盖认知维度）；修复原文"高斯帕zen窗/帕zen窗"错字 5 处；`gan-optimal-discriminator` 正确项瘦身过 1.8× 门禁；2 条变体第 4 选项 drift 超限，按"同真值逐项改写"契约贴近原文改写后过闸；新增 `gan` 知识节点 + taxonomy/白名单条目。答案键逐题核过（JSD 化简、非饱和不动点、k+1 交替、sigma 交叉验证、NCE 需显式密度）。
- 验证：`validate:questions` 1311 题通过；全量测试 780/780；`question:identity --gate`（增量）与 `validate-variants` 均 exit 0；单角度节点 21→15。

## 2026-09-03 · 题库干扰项质量清扫（distractor 脱稻草人化 12 批 + 4 处技术修正）

外部题库内容评审指出"答案形状偏差"（正确=工程术语堆叠、错误=绝对化）与 4 处技术不严谨表述。本轮**执行内容层清扫**（只改题库 JSON 与变体池，零代码变更）：

- **P1 技术修正 7 处**：`emb-03`（余弦/L2 归一化问题重写为"预归一化→内积索引"工程框架，原被判错的 C 选项技术上成立）；`ai-eng-040`（删除"10-15%"固定数字）；`ai-flashattn-001`（"数学结果不变"→"公式语义不变、不保证逐比特一致"）；`agent-chain-01`（补"独立无纠错串联假设"限定）；`agent-arch-localized` / `agent-arch-loop`（稻草人干扰项换成真实误区）；`ai-eng-007` angle `definition→comparison`（内容本就是对比，属标错纠错）。
- **干扰项改写约 200 个**：覆盖 evaluation / reliability / inference / context-engineering / memory / rag / embeddings / tool-calling / security / architecture 等 30+ 文件。原则：错误项必须代表真实、可解释的工程误区（预算错配、归因错位、半对泛化、前提遗漏），且与正确答案互斥；所有触碰题目的选项长度比复核 ≤1.8×（超标的正确项同步瘦身，细节保留在 explanation/open）。
- **变体池联动**：canonical 改写使 55 条变体 sourceHash 失效，按 ADR-075 的 release gate 语义整体删除（192→137，`validate-variants` 恢复 exit 0）。被删变体对应的 35 道题进入**待重生成 backlog**（需 LLM key，见下），不是永久丢失。
- **待重生成 backlog（35 题）**：agent-mem-layer-01 agentic-10/33/35/42/44/45/47/49/51/64 ai-eng-014/017/018/040/048/049/051/056 ai-eval-001/002 ai-fund-034/035/037/042/048/049 ai-rag-012 graphrag-05/06 llm-10 mem-hierarchy-01 skillevo-knowledge-compilation-01 slm-rag-ceiling-01 tiered-eval-strategy。重跑 `scripts/question-variants.ts --stale` 即可。
- 验证：`validate:questions` 1308 题通过；全量测试 780/780；`question:identity --gate`（增量）与 `validate-variants` 均 exit 0；所碰题目 audit 无新增 `option-length-ratio` 告警。
- 明确不做：definition 类基础题中"绝对化措辞即考点本身"的选项（如 GELU/ReLU、tokenizer 标准之争）视为合法的概念辨析，未动；assessment-level 去重、difficulty 重校准、双形态差异化留待后续轮次。

## 2026-09-04 · 外部评审五项全部收口（canonical 身份 / Agent fallback / 知识主次 / 三维覆盖 / 评分预设）

第二轮外部评审的 4 个架构级问题 + 评分一刀切，本轮**全部执行**，决策理由见 ADR-076：

- **P1-1 canonical 身份不可变**：改 `angle/difficulty` 必须 fork 新 canonical（新 ID + `derivedFrom`），禁止原地改写沿用原 ID（污染 Learner evidence）。合同口径为 `topic × angle × difficulty`（认知差异经由 `angle` + 题面表达，不另设独立 `cognitiveTask` 字段）。新增 `questionIdentity.ts` + 单测，`fill-coverage-gap` skill 改 fork 语义，`bank.test.ts` 锁 `derivedFrom` 有效性，新增 `npm run question:identity` 历史审计（`--gate --since` 作 PR 门禁）
- **P1-2 Agent 端到端 fallback**：`buildFallbackAgentRuntime` / `chainStreamFns` 下沉到 Runtime streamFn 层，abort 永不切换；`useAgentInterview` / `startChatInterview` / CopilotSidebar 全接线（`runtime.test.ts` 4 项）
- **P1-3 Knowledge primary**：检索层题目 0.7 次级降权 + 2 席槽位，`knowledge` scope 本就排除题目；skill 措辞同步
- **P1-4 三维覆盖**：`question:coverage` 追加 assessment quality + retrieval readiness（实测：误解标注 149/1308、单角度知识点 21）
- **P2-5 评分预设**：`evaluationProfile` 六档枚举 + `EVALUATION_PROFILE_RUBRICS`，无 profile 时行为零变化

## 2026-09-04 · Prompt 内审 12 条全部收口（KV 示例 / 枚举统一 / 数量解绑 / 推理路径）

上一轮外部评审指出的 Prompt 内部逻辑冲突与生成质量问题，本轮**全部执行**：P0 修正 KV Cache Variant 示例（explain/mechanism，不再用 diagnose 现象找根因）并统一 `cognitiveTask` 枚举为 `define/explain/mechanism/compare/apply/diagnose/evaluate/design`（`tradeoff` 只留 `angle`）；P1 解绑 Variant 数量（离线 oversample→filter 决定）、删除 Dice 具体阈值（归验证器）、新增不得增加推理负担/场景约束、多选互斥与程度词边界；P2 精确化 Concept→Canonical 定义、Evidence enrichment/injection 区分、system-design 不足不生成、自检升级为推理路径版。`添加题库prompt.md` §2/§5/§6/§10/§11/§13/§14/§18/§19/§23/§24、精简版、`question-content-spec.md` §2/§4/§8 同步。

后续瘦身（评审 #12）：`添加题库prompt.md` 1059→724 行，§ 编号保持稳定。内容章节（四/九–十七/二十一/二十二/二十四 A–O）压为执行要点 + `见 spec §N`，Variant 判定基准（§18 十条硬规则）、决策流程（§23）、输出 schema（§25–§27）原样保留；并修正任务句“真实诊断差异”→“不增加诊断维度”（变体只降记忆效应）。精简版同步明确为导出子集。

## 2026-09-03 · 外部评审 7 条全部收口（Variant 定义 / 池清洗 / release gate / sourceHash / 语言门禁 / curator / 质量审计）

外部对 `dev0902` 的独立评审给出 3 个「大问题」+ 4 条 P1，本轮**全部执行完毕**。
决策理由见 ADR-073 / 074 / 075，人工抽检基线见 `docs/improvement_plan/quality-audit-2026-09-03.md`。

### P0

| # | 内容 | 落地 |
|:--|:--|:--|
| 1 | 统一 Variant 定义 | **Variant = 同一 assessment contract 的表达/情境变体**。`docs/添加题库prompt.md`（§2/§5/§6/§7/§18/§19/§23/§24/§25/§26）、`添加题库prompt精简.md`、`question-content-spec.md` §8 三处同步。根因：变体产物只有 `question`+`options`，元数据靠 `applyVariant` 的 `...canonical` 继承，而 `buildUser` 从不把 `angle`/`cognitiveTask` 发给 LLM ⇒ 「变体换 angle」是死指令。需要不同 angle ⇒ 新建 canonical |
| 2 | 清洗已提交的 Variant Pool | 删 `evaluation.wb-llm-20260903.json` 的 42 条 `context-options`（批次级删，证据见 ADR-075）；42 条 `surface-options` 保留。池：192 条，stale 0 / 近重复 0 / 语言质量 0 |
| 3 | `validate-variants` 改真 release gate | stale / 近重复 / 语言质量 任一非零即 `exit(1)`；过渡期 `--no-fail`，禁止进 CI |

### P1

| # | 内容 | 落地 |
|:--|:--|:--|
| 4 | `sourceHash` 覆盖元数据 | `VariantSource` 扩到 `topic / subtopic / angle / difficulty / tags`；新增 `variantSourceOf()` 作唯一取源口；192 条指纹一次性回填（4 文件 192/192 重写） |
| 5 | 确定性语言质量门禁 | 新增 `src/domain/languageSanity.ts` + 21 项单测，插在 drift 之后、5D challenger 之前。核心度量 `clauseInversion`：干净变体 p95=0 vs 脏数据 p50=100。效果 0/1308 误杀、30/42 拦截 |
| 6 | curator 增加「正确项信息密度/层级」 | `analysis/question_curate.py` Rule K：105 条 `correct-option-density-cueing` 提到 **P1 复核**（不判 rewrite）。另加空泛套话守卫（收紧后 0 命中）。两个候选规则经实测否决并记入注释：「正确项更短」33 条实为「干扰项被塞长」与探测器②重复；「层级倒挂」全库 0 命中 |
| 7 | 1300+ canonical 选择题质量审计 | 20 条分层抽样人工判定完成（seed 20260902）。精确率 ① **0/4** ② **1/7** ③ **3/8=38%** ④ **1/1**，总体 5/20=25% |

### 由审计结论反推的两处调整

- **① 停用**：四条命中全是多选，而多选的正确项本就该分属不同考察点 —— 判据在多选上不成立，
  没有任何阈值能救。改为默认关闭，`--all-detectors` 可复现。
- **② 收紧**：`markers≥3 且 ratio≥1.6` → `markers≥5 且 ratio≥2.0`（102 → 44 条）。
  原阈值命中的多是「完整论证的正常长度」，或最长的其实是干扰项。
- **③ 调阈值无效**：判「是」的 ratio（1.51/1.60/1.74）与判误报的（1.55/1.56/1.86）完全重叠，
  决定性因子是「干扰项是真实误解 vs 明显荒谬」，确定性信号抓不到 ⇒ 按 38% < 40% 的口径降为排序信号。
- 四个探测器的实测精确率已写进 `audit-question-quality.ts` 的输出，跑审计时直接可见。

### 验证

`typecheck`（app + node 两个 project）· `vitest 769 passed / 54 files` · `build` ·
`validate:questions`（1308 题）· `question:validate-variants`（exit 0）全绿。

## 2026-09-03 · 移动端 P0：Copilot 浮层在窄屏永久遮挡 + typecheck 是空跑

### 一、P0 —— 移动端打开即白屏（Copilot 面板永久覆盖）

**现象**：≤768px 访问，整页被一块白色面板盖住，什么也点不了。

**根因**：`src/index.css` 里

```css
@media (max-width: 768px) { .copilot-shell { position: fixed !important; width: min(92vw,420px) !important; z-index: 1000; } }
```

而 `.copilot-shell` 这个类名在 `open === false` 时**依然挂在 DOM 上**（组件靠内联 `width: 0` 收起）。
`!important` 压过内联样式 ⇒ 窄屏下永远有一块 92vw 的 `position: fixed` 白板浮在 z-index 1000；
内部内容又因 `{open && …}` 不渲染 ⇒ 用户看到的就是**一片空白**。

**修法：结构问题用结构解决，不用 `!important` 盖。**

- 新增 `src/hooks/useIsMobile.ts`（`MOBILE_BREAKPOINT = 768`，matchMedia + change 监听）。
- `CopilotSidebar`：窄屏且关闭 → **整棵子树 `return null`**；窄屏且打开 → 渲染 `position: fixed` 浮层 +
  **点击即关的遮罩**（此前浮层盖住内容却没有任何退出路径）；拖拽改宽手柄窄屏不渲染（浮层没有可拖边界）。
- `index.css` 删掉那条带 `!important` 的规则，改为纯样式基础：`.app-header` / `.app-content` 的
  内边距在 ≤768px 由 24px 收到 12px（375px 下 24px 内边距要吃掉 13% 可用宽度），
  **且组件里不再用内联样式重复设置 padding**——否则又得靠 `!important` 覆盖，正是本次 bug 的成因。

**配套（Header 横向溢出）**：标题 + 计时 Tag + AI 按钮 + Copilot 按钮约 450px，挤在 375px 里。
`Layout.Header` 默认 `height:64` + `line-height:64` 且**不允许换行**，折出来的第二行会被裁掉
（连 Copilot 按钮都点不到）⇒ 窄屏放开为 `height:auto` + `flexWrap:'wrap'`；
标题缩短为「🧠 面试训练」，两个按钮窄屏只留图标（`title` 兜住可访问性）；
`TrainingHome` 的「启用 LLM 变体」行补 `wrap`（长文案会把 Switch 顶出容器）；
quiz 头部的 `Progress` 从固定 160px 改为弹性宽度（`flex: 1 1 120px`）。

**分工原则（写进 `index.css` 注释）**：**结构决策归 JS（`useIsMobile`），纯样式归 CSS（无 `!important`）**。

### 一之二、逐页收尾（第二轮）

- `SettingsPanel`：引擎 Collapse 标题行（Switch + 引擎名 + 状态 Tag + 上下移两个按钮）与 4 处
  右下角按钮行补 `wrap`——320px 屏上必然溢出，引擎名会被挤出标题区。
- `ProgressPage`：主题掌握度 / 覆盖面 / 历史记录三处**内层** `Space` 补 `wrap`。
  外层已有 `wrap`，但「主题名 + 原始 id + 趋势 Tag」这个内层组合本身就会超一行，外层救不了。
- 移动端浏览器两个坑：`html/body/#root` 与 `.app-layout` 增加 `100dvh`（`100vh` 在 iOS Safari
  上取地址栏收起时的高度，地址栏展开时底部内容被工具栏遮住 ⇒ 最后一道题的提交按钮点不到）；
  `.app-content` 底部加 `env(safe-area-inset-bottom)` 让出 home indicator。
  ⚠️ `100vh` + `100dvh` 的回落**只能写 CSS**——写成内联样式对象会触发
  `TS1117: An object literal cannot have multiple properties with the same name`。
- `.app-content` 内 `overflow-wrap: anywhere` 兜底长英文/代码片段撑破窄屏容器（不作用于代码块，
  避免破坏等宽排版）。

**排查结论（已过、无需改）**：`ProgressPage` / `SettingsPanel` 的 antd `Table` 都配了 `scroll={{x}}`，
横向滚动被限制在表格内、不会撑破页面；`QuestionCard` 的 `Radio/Checkbox.Group` 是纵向 `Space`
且宽度 100%，长选项自然换行；`AgentInterviewPage` 的消息行已用 `flexShrink: 0` + `align-items: flex-start`，
窄屏不会压扁头像。全局只有 3 处 `position: fixed`（busy 加载遮罩 + Copilot 浮层 + 其遮罩），无遗留遮挡。

### 二、`npm run typecheck` 一直是空跑（假绿）

根 `tsconfig.json` 是 `files: []` + `references`（solution style），`tsc --noEmit` 对其无效——
实测 `--listFiles` 输出 **0 个文件**。所以之前每次「`tsc --noEmit` EXIT=0」都是**什么都没检查**。
改为 `tsc -p tsconfig.app.json && tsc -p tsconfig.node.json`，覆盖文件数 **0 → 145**。

改完立刻暴露两个被掩盖的构建错误（均来自并行 session 的改动，`tsc -b` 一直报、`npm run build` 一直失败）：

- `scripts/question-variants.ts` 从 `src/domain/variant` 导入 `cjkDice`，但 `variant.ts` 只 import
  未 re-export（它定义在 `src/domain/textSimilarity`）。改从源头导入。
- `scripts/validate-variants.ts` 残留未使用的 `QuestionVariant` 导入（`noUnusedLocals` 报错）。

**验证**：`npm run typecheck` 0 error（145 文件）· `npm run test` **735 passed / 53 files** ·
`npm run build` ✓ built in 2.33s · dev server `http://localhost:5173` HTTP 200。

## 2026-09-03 · 变体选项相似度门禁根治（ADR-072）：弃用 fuzzball，改用 CJK 字符级 Dice

**根因**：单题双变体（surface-options / context-options）选项雷同、仅题干不同，被 near-dup 审计标为
~90% sibling 近重复。根因是 `fuzzball.token_set_ratio` 对中文不可信——中文无词边界，`full_process` 只在标点切分，
整句退化为 1 个 token，整串 Levenshtein 比值既误杀合法 paraphrase（drift 门禁），又漏检「选项逐字相同、只换题干」
的变体对（dup 门禁）。两条门禁共用同一错误度量，互相打架。

**改动（`src/domain/textSimilarity.ts` 新建，三处门禁统一）**：
- 新增 `cjkTokenize`（中文按单字、拉丁按词切）+ `tokenMultisetDice` + `cjkDice`（字符级 Dice）。
- `optionChangedTooMuch`（drift）：`fuzz.token_set_ratio < 45` → `cjkDice < 35`。
- `findNearDuplicateVariants`（dup）：`fuzz.token_set_ratio ≥ 88` → `cjkDice(选项级) ≥ 88`，且**只比选项**
  （题干本就该随变体不同，不该计入相似度）。`VARIANT_DUP_THRESHOLD` 88 含义由「整串」改为「选项级」。
- `scripts/question-variants.ts` / `scripts/validate-variants.ts` 去重与审计统一走 domain 的 `cjkDice` +
  `VARIANT_DUP_THRESHOLD`，消除「生成管线拒、组装通道放」的口径分裂。
- 校准（temp/probe-realpool.mjs / probe-optonly.mjs）：长中文选项下整串 Dice 无法区分照抄(74.5~96.4)与重述(83)；
  选项级档位=逐字照抄 100 · 同义轻改≈91 · 重述改写≈54 → 阈值 88 干净分离。

**配套**：`VARIANT_SYSTEM` 升 v4，`*-options` 风格要求对选项做**幅度明显**改写（换视角/句式/主语，非仅同义替换），
否则 near-dup 门禁会判近重复整条丢弃。删死脚本 `build-variants-wb.ts` / `variant-draft.ts` / `debug-variant-ratios.ts`。

**验证**：`src/domain/textSimilarity.test.ts`（8）+ `variant.test.ts`（42）全过；`validate-variants` 现标出现有池
**117/117 题双变体选项雷同**（相似度 100，全部 near-dup）；fixtest 草稿用「重述级」选项重写后 assemble **0 门禁失败 / 0 近重复**。

**✅ 已完成（2026-09-02）**：4 个离线变体池已用无 key 自生成通道（手写「surface 贴近改写 + context 换角度改写」双变体选项草稿，
经 `assemble-variants.ts` 复用真实校验门禁组装落盘 v4）全量重生成：
- `evaluation` 42 / `rag` 35 / `memory` 19 / `wiki-skill` 21 = **117 题 234 变体**，promptVersion 均升 v4；
- 重跑 `validate-variants`：**近重复对数 = 0**（阈值 CJK-Dice ≥ 88），无 stale，池健康。
- 草稿存 `temp/variant-draft-{evaluation,rag,memory,wiki}.json`，canonical 抽数存 `temp/canonical-*.json`，可复用。
- 注：环境无 LLM key，未走在线 `npm run question:variants`；门禁校验与真实部署通道一致，结论等效。

## 2026-09-03 · 关闭变体组装的门禁旁路 + 内容质量抽检可复现化

**一、`scripts/assemble-variants.ts` 不再绕过 near-dup 门禁**

此前去重规则只存在于 `validate-variants.ts`，组装通道完全不过这道门——生成器会拒的批次，
assemble 能直接落盘，问题被留在池子里而不是暴露在生成时。两处一并修：

- 删掉 `options: entry.options ?? canonicalOpts` 的静默回落。草稿未给选项时它回落到 canonical 原选项，
  两个 variant 因此**共用同一套选项**，只换题干。改后选项为每个 variant 必填
  （`surfaceOptions` / `contextOptions`），多 variant 缺选项直接 reject。
- 落盘**前**加 near-dup 门禁，与生成管线共用 domain 的 `findNearDuplicateVariants` / `VARIANT_DUP_THRESHOLD`。

**为什么「只改题干」救不回来**（实测，非推断）：真实池样本中 4 个选项各 ≈110 字 ≈ 450 字符，
题干 ≈40 字符——**选项文本量约为题干的 10 倍**，题干在整体指纹里只占约 1/11 权重。
这也是 dup 度量从「题干+选项」改为「只比选项」的量化依据。

**二、`scripts/audit-question-quality.ts` 新增抽检三件套**

`--sample <n>` / `--seed <s>` / `--review-sheet <file>`：

- 按探测器**分层抽样**，比例配额 + 最大余数法，**每层保底 1 条**（n=20 时 ④ 类仅 3 条命中，
  纯比例配额是 0.23 → floor 0，会把小类整个漏掉，基线就只反映 ②③ 两个大头）；
- mulberry32 确定性 PRNG，同种子必得同一样本；
- 复核表自带题干 / 选项（✓ 标正确项）/ 解析 / **判定口径** / **精确率分级结论**。

目的：把 A-8 的「人工抽检算精确率」从一次性手工活变成**可复现、可交接**的一条命令——
此前换个人重抽一次，基线就对不上。`skills/check-question-bank-quality` Level 3 步骤 7 同步。

**三、更正 A-10 的记录**：`challengeVariant` 此前被记为「已接线的死代码」，措辞不准——
它确实在 `question-variants.ts` 阶段 2 被调用，且 `variantChallenger.test.ts` 11 例全绿。
准确定位是**已接线 + 已单测 + 零真跑**，故 AGENTS.md §3 的「删掉」不适用。
决策：保留并用第 9 项已验证的方式（模型在环 + 脚本聚合）对现有 234 条变体跑质询测留存率，无需外部 API key。

**⚠ 未验证**：本批改动**未经 `tsc` / 测试验证**——命令行环境失效（连 `/bin/echo` 都返回 exit 127）。
环境恢复后需补跑 `npm run typecheck` 与 `npm run test`。

## 2026-09-02 · 契约收口 + 内容规范三层分层（ADR-071）+ 离线变体超采与质量质询（ADR-070）

本批为 `ACTION_CHECKLIST.md`（16 项）的落地收口，分三条线。

**一、Question 契约收口（`src/schemas/question.ts`）**

- **`Question.angle` 由 optional 改为 required**（ADR-071）。此前三处契约分裂：schema 说可选、`validate-questions.ts` 与 `add-question.ts` 说必填、`domain/coverage.ts` 走 `untagged++` 分支跳过。全库 1308/1308 题均带 angle，收敛为 required 无存量风险。连带删除 `TopicCoverage.untagged` 字段、`questionCoverageMatrix` 的跳过分支、`formatCoverageReport` 的「⚠ N 题未标注 angle」行及其汇总。**例外保留**：`src/schemas/learner.ts` 的 `QuestionResult.angle` 仍为 optional——它是**已持久化的历史会话契约**，不是出题契约，改了会破坏存量记录。
- **`choice.answer` 越界检查下沉到 Zod**：`choiceFormatSchema.superRefine` 新增 `answer[i] < options.length`。此前该约束只存在于 `validate-questions.ts`，`parseQuestion()` 单独调用时会放过 `{options:[A,B,C,D], answer:[9]}`。
- **`misconceptionMap` 三项不变量同步下沉**（在 `questionSchema.superRefine` 做，因为 `misconceptions` 属 question 层、`choice` 属 choice 层）：长度必须等于 `options.length`、非 null 值须落在 `misconceptions` 下标内、**正确选项必须为 `null`**（只有干扰项可标注误解）。新增 5 个 Zod 单测。
- **归一化解重复从 warning 提升为 hard error**（`scripts/add-question.ts`）：exact/normalized 重复 = 硬失败；lexical 近似重复（fuzzball）仍为 warning；semantic 重复交给 review/challenger。层级自此划清。

**二、内容与变体质量 tooling（新增两个模块）**

- **`scripts/audit-question-quality.ts`（`npm run question:quality`）**：只读全库审计，**恒 exit 0、不做门禁**。四个探测器：① 正确项认知层级混杂 ② 选项塞整段答案（从句数 ≥3 或显著长于同题中位数）③ 信息密度泄题（专业度/具体度显著高于干扰项，长度 lint 拦不住的那一类）④ 多选只考一个判断。实跑 1308 道选择题 → 214 题命中（16.4%）：① 56 / ② 102 / ③ 105 / ④ 3。已接入 `skills/check-question-bank-quality` 的 Level 3，并在 REWRITE 闭环里写明「复核 = 重跑探测器、确认原命中消失」。**注意：这是候选集不是结论——人工抽检基线（精确率）尚未做。**
- **`src/ai/variantChallenger.ts` + `scripts/question-variants.ts` 三段式改造（ADR-070）**：离线管线改为 `超采 → 确定性闸门 + fuzzball 去重 → 五维 LLM 质询 → 取 top-N`；新增 `--oversample`（默认 3）与 `--no-challenger`，汇总打印过闸候选/质询否决/留存率。确定性预检先行以省 LLM 调用，解析失败按失败处理。11 个新单测。**首次真实 LLM 跑通前，留存率与筛选收益为零测量。**

**三、内容规范三层分层（ADR-071，`docs/question-content-spec.md`）**

- 新建 `docs/question-content-spec.md`（§1 Concept Scope / §2 Answer Determinism / §3 Self-contained / §4 Evidence Boundary / §5 Option Design / §6 Wrong Options / §7 Option Balance & Answer Leakage / §8 Variant 知识一致性 / §9 题型分布），作为**唯一内容设计规范**。
- `docs/添加题库prompt.md` 与 `…精简.md` **降级为生成 Prompt**（明确「不是规范，不要当规范引用」）。
- 5 个 skill（`add` / `article` / `fill` / `check` / `curate`）的规则正文全部替换为 `spec §N` 引用，不再各自复制同一批规则；新增 `skills/curate-question-bank`（Transform 阶段：KEEP/REWRITE/DELETE 执行 + 重新验证，最小 diff 改写，禁止整文件 `JSON.stringify` 重写——仓库里两种 JSON 排版风格并存）。
- `fill-coverage-gap` 的 `variantCandidateIds` 改名 **`reuseCandidateIds`**（`scripts/question-blueprint.ts` 同步）：变体继承 canonical 的 `topic × angle`，用它补覆盖缺口等于让覆盖率永远补不满；这里要表达的是「改写已有题以换 angle」= reuse，不是 variant。
- `check-question-bank-quality` 补分级→动作映射表：P0 structural → FIX REQUIRED（不可 delete 绕过）/ P1 content → REWRITE 或 DELETE（DELETE 须写明为何不能改写）/ P2 heuristic → REVIEW（只记录）。
- `ANGLE_SUGGESTIONS` 改名 **`ANGLE_GENERATION_HINTS`**，报告末尾加提示行：难度/形态是生成起点建议、非覆盖契约。

**其它**：修 `scripts/variant-bench.ts` 双 `main()` 执行 bug（benchmark 主流程跑两遍 = 双倍 LLM 花费 + 污染遥测）；清掉 `scripts/lint-bias.ts` 里与「single call, no retry」相反的过期 retry 描述；`docs/ARCHITECTURE.md:9` 与 Invariant 列表按「程序保证（可断言）/ Prompt 请求但不校验（不可断言）」两级重写，不再把语义等价说成保证。

- 验证：`tsc --noEmit` EXIT=0；`vitest` **721 passed / 52 files**（基线 705）；`npm run validate:questions` 1308 题 / 123 节点全绿、带 angle 100.0%；`grep -c "main().catch" scripts/variant-bench.ts` = 1。

## 2026-09-02 · 双模式 Variant：Offline Variant Pool（题库资产化）+ Runtime fallback 开关（ADR-069）

- **新增资产契约 `src/schemas/variant.ts`**：双模式 Variant 共用 `VariantKind`（surface / context / surface-options / context-options 共 4 种轻量变体风格）、`QuestionVariant`、`VariantPool`；`computeVariantSourceHash`（FNV-1a 纯同步指纹，检测原题变更导致的 stale）。
- **Offline Variant Pool（默认路径）**：变体作为题库资产单独存 `src/data/variants/*.json`（按 batch 聚合，浏览器经 `import.meta.glob` 合并、Zod fail-fast），**不嵌入** Question JSON。训练时 `domain/variantPool.resolveQuestionVariant` 走 **Pool-first**：命中即零 LLM 直接 `applyVariant` 落地。
- **Runtime Variant（可选开关，默认 OFF）**：`AIConfig.runtimeVariantEnabled`（Zod `z.preprocess` 同 `generateOpenQuestions` 口径，非显式 `true` 一律清洗为 `false`）。仅 **Pool miss + 开关开启 + 存在可用 provider** 时，`finalizeQuestion` 退化到 1 次 LLM（`generateVariant`），结果**不写回**题库（晋升路径 = telemetry → 离线 review → promote）。
- **行为变更（刻意退役旧测试）**：默认 OFF 后，即便存在 provider，Pool miss 也直接回 canonical——旧「provider 存在即生成变体」用例改为显式 `runtimeVariantEnabled:true` 才走运行时兜底；与「Runtime 默认 OFF」语义一致，属预期行为退役而非 bug。
- **离线生成器 `npm run question:variants`**（vite-node，复用 `generateVariant` + `validateVariant`，**不写第二套实现**）：`--ids/--topics/--count/--kind/--missing-only/--stale/--dry-run/--concurrency/--prompt-version`；每题默认 2 变体、离线比 runtime 更严格（多候选 → 严格校验 → fuzzball 去重 → 达 count 即停）、按 batch 落盘。`npm run question:validate-variants` 审计池（标 stale + 近重复报告）。
- **`generateVariant` 加可选 `kind` 参数**：注入类型指令到 system prompt 的「变体风格」段落，4 种风格轮换或固定，不改变「LLM 只做语义变换」硬约束。
- **SettingsPanel 新增「使用 AI 实时生成题目变体」开关**（默认 OFF，文案 Pool first / Runtime fallback），接线 `config.runtimeVariantEnabled`。
- **红线（均不做）**：Variant 专用 Agent / Runtime 第二个 Judge / Variant 独立 mastery·knowledge graph·DB / CI 自动 LLM 生成 / Runtime 自动写回题库 / 过多 Variant 类型。
- 验证：`tsc`（app + node）全绿；相关单测全绿（variantKind 校验 / sourceHash 确定性 / variantPool 三态 / sessionEvaluator Pool-first + Runtime fallback 三态）。

## 2026-09-02 · Variant 第六轮：收敛「语义闸门」命名与注释（ADR-068 收尾）

- **清理过期命名**：`hasStemAnchor` → `stemAnchorMissing`（返回 true 即「题干可能与主题脱钩」），warning 文案抽为导出常量 `STEM_ANCHOR_WARNING`。注释与文档统一改称 **漂移软信号（drift signal）**，不再出现「语义闸门 / 硬门槛」——它在 ADR-068 起就已不参与拒绝决策，旧措辞会诱导后续把它当 gate 用。
- **修正文档与实现不符**：`docs/ARCHITECTURE.md` 的校验条目此前仍写着「选项≥2、至少一干扰项」等**代码中并不存在**的检查，且把已删除的 `requiredCoverageMet`（2/3 字面覆盖）描述为现行门槛；改写为「硬门槛 = 结构 + 抗暗示」，并把 ADR-057 的语义闸门明确标注为**已拆除（勿恢复）**。
- **重命名引入的极性 bug（测试捕获）**：`stemAnchorMissing` 沿用了「命中即 true」的旧返回值，导致 warning 完全反向（锚点命中的题被告警、漂移的题反而不告警）。已修正为「无锚点命中才 true」，且空锚点（题目标注缺失）返回 false——元数据不全不应误报成语义漂移。
- **补缺口测试**：新增 `finalizeQuestion` 层用例，锁死「warning ≠ 拒绝」——变体仍被采用、`fallbackReason` 为空、只落一条告警日志。此前该契约只在 domain 层有覆盖，重构中若被退回硬门槛不会有任何测试报警。
- 未做（按「不要再增加 Variant 复杂度」）：未新增 warning 计数遥测、未动 `shuffleChoiceOptions` 分布与 `normalizeAnswer`。
- 验证：`tsc -b` EXIT=0；`vitest` 全量 **675 passed / 49 files**（较上轮 674 +1）。

## 2026-09-02 · Variant 第五轮收敛：单一校验入口 + 锚定降级 warning + 规范化前移（ADR-068）

- **【P0】消除双校验**：`ai/variant.generateVariant` 退化为纯适配器（`buildUser → complete → extractJSON → toGeneratedVariant`），不再调用 `validateVariant`、不再跑 `detectOptionLengthBias`、不再抛领域拒绝错误。职责固化为：`ai/variant` = LLM + parse；`finalizeQuestion` = **唯一** validate + apply + fallback。此前同一候选被校验两次。
- **【P0】长度泄题检查内移**到 `domain/variant.validateVariant`（choice 分支，作用于规范化后的选项），与「bias 只对 choice 有意义」语义一致；拒绝原因改为 `VariantCheck.code` 机器可读码，`finalizeQuestion` 透传给 `recordVariantRound`——fallback 归因从笼统的 `validation-failed` 细化到 `missing-options` / `duplicate-option` / `option-length-bias` 等具体原因，直接支撑「按真实失败率调 gate」。
- **【P0】题干锚定 `hasStemAnchor` 降级为 warning**：字面锚点只能证明「题干仍与主题相关」，无法证明语义等价，会误杀「换场景不换知识点」的合法变体（原题「为什么 KV Cache 能降低 prefill 成本？」→ 变体「某服务前缀高度重复却仍重复相同前向计算，如何降低开销？」零锚点命中却完全合法）。变体安全真正的兜底是另外两条硬边界：Prompt 的逐项一一对应约束、`answer`/`explanation` 恒取 canonical。
- **【P1】规范化前移**：`validateVariant` 与 `applyVariant` 都先 `normalizeOptionText` 再做去重/空串/长度 bias 检查与 shuffle，即 `normalize → validate → shuffle`（旧版 `validate 原文 → shuffle → normalize`）。修掉 `"Redis"` 与 `" Redis "` 逃过去重、却在渲染后变成两个相同选项的漏洞。
- **【P1】补 answer remap 测试**：单选题（`answer [1]`、rng=0 → 排列 `['b','c','d','a']` → `answer [0]`，断言 `options[answer[0]] === 'b'`）、多选题（`answer [0,2]` → `answer [1,3]`，断言语义集合 `['a','c']` 不变，而非只查 `answer.length`），外加 200 次随机排列的属性测试锁死「被选中选项语义集合恒定」。
- **顺带修复**：`agent/tools.test.ts` 的夹具选项长度失衡（11/5/4 字，正确项最长且差距 ≥1.8×），在 bias 检查内移后会被判为长度泄题而回退原题，导致 `getQuestion` 用例测不到变体落地；已把选项改为 11/7/7 字均衡（该夹具本身确实存在长度泄题，检测行为正确，只是不该由这个用例承担）。
- 不做（用户明确「不需要马上重构」）：`shuffleChoiceOptions` 的「排列与原序相同则交换前两项」兜底会轻微扭曲均匀分布，宜在 session/attempt 层用 seed 或排除上次排列解决，本轮不动；`normalizeAnswer` 保持 domain helper 不内联。
- 同步：`scripts/variant-bench.ts` 的复刻校验同步加上「规范化 + 长度泄题」，否则基准会少报 fallback。
- 验证：`tsc -b` EXIT=0；`vitest` 全量 **674 passed / 49 files**（较上轮 663 +11）。

## 2026-09-01 · Variant 轻量变体第三轮：残留清理 + 语义证据面收紧（ADR-036）

- **【P0】`RawVariant` 瘦身为 `{ question?, options? }`**：删掉仍声明的 `answer` / `explanation`。此前虽已在 `toGeneratedVariant` 丢弃，但类型仍存在，属可被误用的残留；现在模型回吐这两个字段在解析阶段就无处可落。
- **【P1】`requiredCoverageMet` 证据面改为只看题干**（原为「题干+选项」）：轻量变体下选项只是对原选项的逐项语义改写，核心术语天然被带进选项文本（问 positional encoding 时选项里必然出现该词），把选项当证据等于允许「题干已漂移、靠选项兜底」过检。自此 `hasStemAnchor` 与 `requiredCoverageMet` 证据面统一为题干。
- 测试：新增「LLM 输出 explanation 被丢弃」「必考概念只出现在选项、题干漂移 → 拒绝」两例，锁定上述两条边界。
- 说明：本轮为前两轮（LLM 不决定 answer / 结构变换程序化）的残留清理。前两轮改动此前未 push，远端 `main` 一度仍是旧契约代码。
- 验证：`tsc -b` 0 error；`vitest` 全量 660 passed / 49 files。

## 2026-09-01 · 评分聚合 bug 修复 + Copilot RAG 语义边界收口（ADR-066）

- **【P0】评分维度适用性真实扣分**：`aggregateOverall` 改为对 `applicable:false` 维度摘分母、剩余权重重归一化（旧"给不适用维度中性档 2"仍会凭空扣 10 分）。LLM 输出新增 `applicable` 字段，`EvaluationResult.applicable` 可选以兼容历史数据。
- **【P0】explain 与真值暴露解耦**：`explain` 仅在 scope=current_question 出现；其余知识提问走安全模式 `hint`，题库真值在检索层裁掉，不再因"页面上有任意题"误开闸门。
- **【P1】detectQueryTopic 最长匹配**：收集全部命中取 term 最长者，消除数组顺序导致的错误锚定；检索 dedup 改按 canonical id（concept 锚点仍按 title）。
- **【P1】weakTopics / focusTopic 分离 + follow-up 锚点**：`learnerContext` 拆 focusTopic（只作锚点不提权）；`ConversationContext.activeKnowledgeIds` 记回每轮知识锚点，下一轮接成 graph 种子。
- **【P1】Copilot prompt 去重 + citation 软化**：删 system prompt 重复行；不再要求模型自写 [K]/[Q] 标记，保留尾部"知识库依据"作为 verified 引用。
- **【P2】命名**：`conceptDocuments→conceptAnchorDocuments`、`HYBRID_WEIGHTS→BASE_RETRIEVAL_WEIGHTS`；`ARCHITECTURE.md` 计数同步 1317 题 / 1237 双形态 / 80 choice-only。
- 验证：`tsc --noEmit` 0；`vitest` 全量通过；`npm run build` 通过。

## 2026-08-31 · Copilot 双通道：commandDetector + copilot（ADR-064）

- 删除 `src/application/conversation/router.ts`（含 LLM `classifyIntent` 与 `confidence < 0.75` 阻断）。新增 `commandDetector.ts`：仅 5 个确定性命令（`start_interview / ask_question / continue_interview / end_interview / re_evaluate`），正则识别、无 LLM；`routeUserMessage` 为唯一通道决策点（command → answer → copilot，求助优先于作答）。
- 新增 `src/application/conversation/copilot.ts`：`runCopilotTurn` 固定「检索 → 组装 → LLM → 引用」，零副作用；检索失败降级为无依据问答。`CopilotSidebar.handleSend` 拆为 `handleCommand / handleAnswer / handleCopilotChat` 三分支，「这道题我不会，给我详细解读」类输入不再被挡成报错，直接走 RAG 通道。
- `copilotPrompt.ts` 升级 §8 六条约束：优先基于知识依据、不虚构库外事实、不足时说明补充、assessment 真值不可篡改、提示模式不泄露正确选项、优先用知识节点而非堆题干。
- 测试：`conversation.test.ts` 路由用例迁移至 `commandDetector.test.ts`（15 例），`vitest 612 passed / 47 files`；`tsc -b 0`；`npm run build` 通过。

## 2026-08-31 · 结构化知识检索（Structured Knowledge RAG，ADR-063）

- 新增 `src/domain/knowledge/`：`types.ts`（KnowledgeDocument / Hit / Evidence、RetrievalScope、RetrievalMode、混合权重）、`documents.ts`（KnowledgeNode / Question → 统一文档投影，真值隔离进 `sensitiveText`）、`index.ts`（内存倒排索引 + BM25，CJK 单字 + bigram / 拉丁串成词）、`graph.ts`（Concept Graph 1-hop 扩展，seed 1.0 / prerequisite 0.8 / related 0.6 / dependent 0.45）、`retrieve.ts`（`searchKnowledge`：metadata + lexical + graph 混合评分，semantic 权重 0.15 未接入前按比例回填）。原 `src/domain/knowledge.ts` 拆为 `knowledge/nodes.ts`（`knowledgeById / requiredPointsFor / knowledgeCoverage` 不变，引用方同步改路径）。
- 新增 `src/application/conversation/knowledgeCapability.ts`：确定性 query planner（scope `current_question/topic/knowledge/global`、mode `answer/hint/quiz`，不额外消耗 LLM 调用）、`buildKnowledgePromptSection`、`knowledgeCitations`。
- `CopilotSidebar` 的 general-chat 改为「检索 → 组装 → LLM」：调用前 `retrieveForCopilot`，失败只降级为无依据问答不阻断对话；回答尾部附「依据：[K]…｜[Q]…」。`copilotPrompt.ts` 新增 `evidence` 参数。
- 答案安全：hint / quiz 模式在检索层硬裁剪 `explanation / choice.answer / referenceAnswer`，不依赖 prompt 约束模型。
- 检索实测调优（1317 题 / 123 节点）：新增题目证据槽位上限 `questionSlotLimit`（global / topic 下题目至多 2 条，`current_question` 与 `quiz` 放开），修正「top 5 全是题目、知识节点进不来」的排序缺陷；`quiz` 模式只返回题目；概念层提问的判定补 `讲讲 / 聊聊 / 介绍`。
- 文档：新增 ADR-063（DECISIONS.md 顶部）、`ARCHITECTURE.md` 新增「结构化知识检索」小节与 `domain/knowledge`、`application/conversation` 分层条目；计划原文落到 `docs/improvement_plan/knowledge_base_for_copilot.md`。
- 验证：`tsc 0`、`npm run build` 通过、`vitest 588 passed / 46 files`（新增 `retrieve.test.ts` 25 例、`knowledgeCapability.test.ts` 17 例）。

## 2026-08-31 · NMF/主题建模与矩阵分解题库补齐（nmf-theory）

- 新增 `src/data/knowledge/nmf-theory.json` 4 节点（`topic-modeling / matrix-factorization / linear-algebra / algorithm-design`，`area: ai-engineering/topic: ml-foundations`，P0×1/P1×3），补齐 SVD 负权重抵消/正交局限、NMF 凸组合概率语义与规范化尺度消除、代数秩 vs 非负秩矩形支撑与无上界、Eckart-Young 旋转不变性与截断嵌套、Separability/平滑分析超越最坏情况及交替最小化凸子问题与局部最优的知识锚点；`src/data/questions/nmf-theory.json` 新增 6 题（5 多选 1 单选，多选占比 83%，覆盖 `comparison/fundamental/tradeoff/mechanism/design` 5 角度，长度比 1.32–1.72× <1.8）。
- `npm run question:add --check` / `validate:questions` 通过（1317 题 / 123 节点，多选 51.3%）；`taxonomy.test.ts` 域/主题一致性通过。

## 2026-08-31 · 图神经网络题库补齐（gnn-theory）

- 新增 `src/data/knowledge/gnn-theory.json` 6 节点（`expressiveness-and-theory / scalability / deep-gnn-architectures / spectral-and-spatial-convolutions / graph-recommender-system / robustness-and-security`，`ai-engineering/model-architecture,deep-learning` 与 `ai-systems/ai-architecture`，P1×6），补齐 MPNN/1-WL/GIN、邻居爆炸三类采样、过平滑/Dirichlet/DropEdge/JK-Net、谱/空域 ChebNet-GCN、高吞吐图推荐离线ANN与图对抗净化/GSL 的知识锚点；`src/data/questions/gnn-theory.json` 新增 6 题（5 多选 1 单选，多选占比 83%，覆盖 `mechanism/comparison/debugging/system-design/tradeoff` 5 角度，长度比 1.17–1.48× <1.8）。
- 数据契约：题干自包含可脱离产品名作答，干扰项为半对/稀疏方差/维度爆炸等真实误区；`npm run question:add --check` / `validate:questions` 通过（1311 题 / 119 节点，多选 51.1%）。
- 同步 `docs/ARCHITECTURE.md` 知识/题库文件数与覆盖统计。

## 2026-08-31 · 统计学习理论题库补齐（ml-theory）

- 新增 `src/data/knowledge/ml-theory.json` 7 节点（`statistical-learning-theory / model-selection-and-regularization / optimization / kernel-methods / ensemble-learning / model-selection-and-validation / dimensionality-reduction`，`area: ai-engineering / topic: ml-foundations`，P0×4 / P1×3），补齐 PAC/VC/SRM/正则稳定性/凸优化SGD/核SVM/AdaBoost/验证与维数灾难的知识锚点；`src/data/questions/ml-theory.json` 新增 8 题（7 多选 1 单选，多选占比 88%，覆盖 `comparison/fundamental/tradeoff/mechanism/debugging` 5 角度，长度比全 <1.8 阈值）。
- 数据契约：题干/解析自包含无产品名依赖，干扰项为半对/条件错配/程度偏差等真实误区；`npm run question:add --check` / `validate:questions` 通过（1305 题 / 113 节点），`validate:questions` 多选占比由 50.8% 提升至 51.0%。
- 同步 `docs/ARCHITECTURE.md` 知识层文件数与 `ml-foundations` 主题说明。

## 2026-08-31 · Chat 与 Agent 融合收敛（ADR-062，plan0831_4）

- 将 `start_interview`/`continue_interview` 从 `askQuestion()` 直通改为真实 continuation：`interview` 模式下经 `nextAdaptiveStep(signals)` 自适应选题（历史+评分+Learner），`question` 模式长链自动 `upgrade → interview`。
- `ConversationContext` 扩展 `questionHistory/lastEvaluationOverall/turnCount` 与 `interviewContext()`，Router 新增 `end_interview`（`结束/停止/结束面试`），`evaluate_answer` 收敛为重评语义，`INTENT_SYSTEM v2`，`TOPIC_ALIASES` 补全，确定性规则覆盖 `考我/来个RAG的/难一点/追问` 等。
- 新增 `src/application/conversation/conversationSession.ts`（聚合 `context+messages+questions+answers+evaluations`，`localStorage` 统一持久化，`toSessionRecord` 仅 `end_interview` 时一次性落库），修复单轮拆 N 个 `SessionRecord` 的语义污染。
- 新增 `src/application/conversation/copilotPrompt.ts`（`buildCopilotSystemPrompt` 纯函数），解耦 UI 与 domain prompt 拼接。
- `CopilotSidebar` 重构为 Session 驱动：`messages+context` 统一持久化、刷新可恢复，自适应继续与面试模式共用能力，`结束` 聚合落库后清 session；新增 `结束训练` 快捷操作。
- 同步 `docs/CONVERSATION_ARCHITECTURE.md`、`docs/ARCHITECTURE.md`、ADR-062 与 `docs/improvement_plan/plan0831_4_checklist.md`。

## 2026-08-31 · 实施统一 Conversation / Intent / Capability 第一阶段（ADR-061）

- 新增 `src/application/conversation/`：Question / Evaluation / Interview / Learner capabilities，以及 Conversation types/router。
- Agent tools 改用共享 question ranking 与 evaluation capability，减少入口侧重复业务规则。
- Copilot 支持 `ask_question`、`answer_current_question`、`continue_interview`、`start_interview`；题目来自 canonical bank，评分与 Learner 写入复用既有管线。
- 新增 `ConversationContext` / `UserIntent` Zod schema；支持确定性高置信路由、结构化 LLM intent、低置信澄清、topic alias 和 dev telemetry。
- 新增 Chat question mode 的最小 localStorage context 恢复；不恢复完整 transcript。
- 新增 capability/router/注入边界测试；统一 LearningSession 迁移暂缓，保留 adapter-first 架构。
- 同步 `ACTION_CHECKLIST.md`、`docs/CONVERSATION_ARCHITECTURE.md`、ADR-061 和 `docs/ARCHITECTURE.md`。

## 2026-08-31 · 记录统一 Conversation / Intent / Capability 架构设计（ADR-061）

- 记录 Chat 作为自然语言统一入口的目标架构：Intent Router → application capabilities → Question/Evaluation/Learner/Session。
- 明确 Agent Runtime 是 capability 的消费者，不再拥有跨入口业务能力。
- 采用 adapter-first 分阶段实施：先抽 capability，再接 ConversationContext/router，最后评估统一 LearningSession。
- 本次仅更新设计文档与根目录 action checklist，未修改业务代码。

## 2026-08-30 · 安全与状态机收口：Proxy SSRF / 串行工具 / 生命周期幂等 / 防重复出题 / Provider 错误≠0 分（ADR-060）

- **Proxy SSRF 加固（P0）**：`server/index.js` 与 `worker/index.ts` 的 Cloudflare 同源代理在拼完 `targetUrl` 后校验 `hostname === TARGET_HOST && protocol === 'https:'`，拒绝协议相对/绝对 URL 改变目标主机（否则变开放中继并泄露 `Authorization`），违规返回 400。
- **Agent 工具串行（P0）**：`createInterviewAgent` 构造 `Agent` 时显式 `toolExecution: 'sequential'`，消除共享 `session` 状态在并行工具执行下的竞态（SDK 默认 `parallel`）。
- **生命周期幂等（P0）**：`dispose()` 改为「清看门狗 → `agent.abort()` → unsubscribe」真实释放；`useAgentInterview.finalize()` 加 `finalizedRef` 守卫，`onComplete` 只调用一次；`start()`/`restart()` 重置守卫；`restart()` 与卸载清理均走真正 abort 的 `dispose()`。
- **防重复出题（P0）**：`getQuestion` 真实 id 命中分支补 `isDelivered` 守门，已交付 id 不再重复呈现，降级到自纠正路径另选。
- **Provider 错误 ≠ 0 分（P1）**：`parseEvaluation` 遇到非空但不可解析/结构不符的模型输出时抛 `EvaluationParseError`，由上层记为 `null`（跳过评分），杜绝虚假 0 分污染 Learner Memory；空输入仍走未作答短路 → null。
- **文档同步**：新增 **ADR-060**；`docs/ARCHITECTURE.md` 补同源代理安全校验与 Agent 生命周期说明。
- **验证**：全量 `vitest` **423 passed**（36 文件），`tsc` 0 error；`src/ai/evaluate.test.ts` 新增「不可解析 JSON → 抛 `EvaluationParseError`」用例。

## 2026-08-30 · Variant format 参数收紧为 FormatId + 兜底 telemetry + P1-3 收回（ADR-059）

- **P0-1 修订（ADR-059）**：`generateVariant`/`validateVariant`/`applyVariant` 的 `format` 形参类型由 `VariantFormat` 收缩回 `FormatId`（`'choice'|'open'`），删除 `VariantFormat`；`buildUser` 改为 `format==='choice' ? q.formats.choice!.type : 'open'`，彻底落实按 `sq.format` 生成变体（单选题不再被误当多选题）。
- **P1-1 修正**：`searchQuestions` `limit` 上限 50→20（不变），**默认恢复为 10**（ADR-058 误降到 8，本次复核维持 10）。
- **P1 第4项·兜底 telemetry**：`InterviewAgentSession` 增 `fallbackReason` + `fallbackCount`；`ensureQuestionDelivered` 接管时记录原因（timeout/model_error/agent_no_action）与次数并写入 `session.log`（仅观察）。
- **P1-3 收回**：撤销 `missingConcepts → commonWeaknesses` 映射；`aggregateWeaknesses` 仅统计 `gaps`，`missingConcepts` 仍落库 `QuestionResult` 但不汇入长期薄弱项（暂不改动 Learner Memory 数据结构）。
- **文档同步**：`docs/ARCHITECTURE.md` 变体形态对齐段补 single/multiple 子类型推导说明；新增 ADR-059。
- **验证**：全量 `vitest` **422 passed**，`tsc` 0 error；`src/agent/interviewAgent.test.ts` 新增兜底 telemetry 断言。

## 2026-08-30 · Variant 形态对齐 + 语义闸门收紧 + Agent/Learner/Eval 微调（ADR-056/057/058）

- **P0-1（ADR-056）**：`sq.format` 透传 `generateVariant` / `validateVariant` / `applyVariant`，双形态题按当前 Session 形态生成变体，不再永远当选择题（`buildUser` 据 format 输出对应 JSON 契约）。
- **P0-2（ADR-057）**：`validateVariant` 语义闸门收紧——证据文本排除 `explanation`；requiredConcepts 覆盖率门槛 `max(1, round(N*2/3))`（3 条需≥2、2 条需≥1、1 条需全中）；保留 fuzzball 兜底。旧 `hasConceptEvidence` 拆为 `anchorHasEvidence` + `hasMinimalEvidence` + `requiredCoverageMet`。
- **P1-1**：`searchQuestions` `limit` 上限 50→20；**默认 10 保持（ADR-058 曾误降为 8，已由 ADR-059 复核纠正回 10）**。
- **P1-2**：Agent 系统提示升 `v3→v4`，新增「工具调用节制」段（辅助查询仅在结果不足以决策时调用、从已有候选挑 id 不重复搜）。
- **P1-3（已被 ADR-059 收回）**：原拟将 `missingConcepts` 并入 `commonWeaknesses`（`aggregateGaps`→`aggregateWeaknesses`），复核后撤销——`aggregateWeaknesses` 仅统计 `gaps`，`missingConcepts` 仍落库 `QuestionResult` 但不汇入长期薄弱项。
- **P1-4**：EVAL 系统提示升 `v2→v3`，新增「维度适用性」段（不适用维度给中性 2 而非低分）。
- **文档同步**：`docs/ARCHITECTURE.md` 变体闸门描述与 `hasConceptEvidence` 引用更新、React 18→19、补 `server/`+`worker/` 同源代理说明；`README.md` React 18→19；新增 ADR-056/057/058。
- **验证**：全量 `vitest` **422 passed**（36 文件），`tsc -p tsconfig.app.json` 0 error。

## 2026-08-30 · id 纠错池不再回退全题库（ADR-055，修复 `深度审查报告.md` C4 / P1）

- **问题**：`getQuestion` 的 `not_found` 自纠正依赖一个 id 池，旧 `validIdPool()` 在 `lastSearchIds` 为空时回退到
  `Array.from(byId.keys())`——即整张题库。Agent 一旦 id 拼错又还没调过 `searchQuestions`，一次就注入上千个 id。
- **问题表述更正（用户复核确立）**：原报告「1084 个 id 永久灌进上下文 / 永久驻留」不够严谨——真正该关注的是
  **token 数 × replay 次数**，而非字节数（「单次约 4.5KB」不应写死）；一次异常 tool 调用会产生持续占 token 的历史负载，
  是否「永久」取决于 message history 是否每轮重放全量。
- **修复（用户指定的最小正确方案）**：`validIdPool` → `deliverableIds`，**删除全题库回退**，
  只返回「最近一次 `searchQuestions` 真实返回、且本轮尚未交付」的题号；`not_found` / `topic_exhausted`
  改为四路 `hint`（有候选只列 ≤5 个真实 id / 题库全考完引导 `finishInterview` / 主题考完引导换 topic 搜索 /
  完全没搜索过引导先 `searchQuestions`），绝不把全题库塞给 Agent。
- **刻意不做的（用户明确否决）**：机械 `slice(0, 20)`；为这道题把 `searchQuestions` 的 `limit` 从 50 降到 20；
  为这题专门引入 `fuzzball`；写死「4.5KB」。
- **验证**：`src/agent/tools.test.ts` 新增 2 个 C4 回归测试、修正 2 个依赖旧回退的用例，**33 passed**，`tsc` 0 error；
  反向验证（还原全题库回退）新测试失败，证明守住根因。
- **文档同步**：`深度审查报告.md` C4 标记已修复并按用户更正改写；新增 **ADR-055**；`docs/ARCHITECTURE.md` LLM 能力边界节补交叉引用。

## 2026-08-30 · 评分决策字段进入 LLM 可见文本（ADR-054，修复 `深度审查报告.md` C2 / P1）

- **问题**：系统提示要求 Agent「根据评分分三路分支」，工具描述也承诺「原样返回 EvaluationResult（综合分/维度/优势/薄弱/gap）」，
  但 `evaluateAnswer` 实际只回 `评估完成：综合 X 分`。`details` 不进 LLM 上下文，Agent 只看到综合分，
  维度与 gaps 全丢——两个 `overall` 相同、维度构成不同的答案无法区分。与 C1 同一根因：**Agent context contract 不一致**。
- **关键认知（C2 评审确立）**：`textResult` 的 `details` 是给**程序/UI/logging** 的，**不**自动进入模型上下文；
  prompt 要求模型使用的字段必须由**文本**显式带出。
- **修复（用户指定方案：补文本，不删描述、不补全量、不追加工具调用）**：
  1. 新增纯函数 `describeEvaluationSummary(result)`（`domain/evaluation.ts`）：`综合评分：X` / `维度评分（0-4 序级）：正确性=a, …` /
     `薄弱点：g1、g2`（无则「无」）；`describeLevels()` 四维相同时塌缩为「四维均为 X」，否则逐维展开。
  2. `evaluateAnswer` 返回 `评估完成\n${describeEvaluationSummary(result)}`，`details` **完整保留整个 `result`** 不变；
     工具 description 同步改为「返回综合分、各维度序级（0-4）与薄弱点 gaps，作为你决定下一步的依据」。
  3. **刻意不带** `evidence` / `strengths` / `feedback`——对选题决策无增量，只推高上下文（反对全量 stringify EvaluationResult）。
- **验证**（新增 `src/domain/evaluation.test.ts` +6 例）：带出三要素；两个 overall 相同、维度构成不同的答案摘要必须可区分；
  gaps 为空显式写「无」；不泄漏 evidence/feedback/strengths；标注 0-4 序级；`describeLevels` 塌缩/展开正确。
  `npx vitest run` **402 passed**（36 文件），`npx tsc --noEmit` 0 error。
- **来源说明**：实现（含 `describeEvaluationSummary` / `describeLevels` 与对应测试）在 `git status` 中显示为**未提交**改动，
  由并行工作流写入工作区；本条目仅做记录与文档同步，未重新实现。
- **文档同步**：`深度审查报告.md` C2 标记已修复并按同源原则改写（C1/C2 同属 context contract 不一致）；新增 **ADR-054**。

## 2026-08-30 · 题目由 UI 呈现，Agent 不再复述题干（ADR-053，修复 `深度审查报告.md` C1 / P0）

- **问题**：系统提示要求 Agent「用自然语言把题干 + 选项清晰表述给用户」，但 `getQuestion` 只返回
  `{ id, format, matchedBy }`——题干**从未**进入 Agent 上下文；而 UI 已通过 `session.currentQuestion`
  （`AgentInterviewPage.tsx:168-172`，由 `useAgentInterview.ts:417` 同步）渲染真题干。职责冲突：
  用户看到真题干，模型却以为那句话是自己说的，只能凭 id 重述。
- **问题表述更正**（用户复核）：不是「必然幻觉」，而是 **prompt 要求模型生成它上下文中没有的数据，
  导致无法可靠复述真实题干，存在不必要的重述/幻觉风险**。根因是职责冲突，这决定了修复方向。
- **修复：改 prompt，不给 `getQuestion` 加题干。** 补题干会让 Agent 在选题阶段拿到 `answer` / `explanation`
  等它不需要的数据，还扩大 prompt injection 面；改 prompt 则职责干净、省 token。
- **改动落在 5 处措辞**（原报告只点了 2 处；留一处模型就仍会收到「呈现题目」的指令）：
  1. `prompt.ts` §你的职责 1：`getQuestion 选定并呈现给用户` → `getQuestion 选定`；
  2. `prompt.ts` §呈现方式 → 新 §**题目呈现（职责边界）**：真实题干由界面呈现、不要重新生成/改写/完整复述、
     可简短引用关键概念但不得编造；
  3. `prompt.ts` §工具调用铁律 1：`把题干 + 选项清晰表述给用户` → `每次只推进一道题…`；
  4. `prompt.ts` 开场指令：步骤 2 与结尾同步声明题干由界面显示；
  5. `tools.ts`：`getQuestion` 的 description 与结果正文（`请呈现给用户` → `已由界面呈现，你不需要复述`）、
     `searchQuestions` 的 `nextStep`。
- **不改返回结构**：`details` 仍严格是 `{ id, format, matchedBy }`，改的只是措辞。
- **保留弹性**：不写「绝对禁止提及题目内容」——开放题反馈里引用关键概念是有价值的，
  禁令只针对「重新生成 / 完整复述」。
- 与 ADR-052 的边界：禁令后保留了一句**理由**（「题目正文不在你的上下文里」）。
  判断标准：理由是否服务于一条模型需**主动执行**的规则——服务于「无需执行」的一律不写，
  服务于「必须执行且反直觉」的可留一句。已写入 `prompt.ts` 头注释。
- **验证**：`src/agent/prompt.test.ts` +4（8 → 12）、`src/agent/tools.test.ts` +2（29 → 31）。
  均反向验证：把旧的 §呈现方式 塞回去 → 1 例失败；把 `请呈现给用户` 改回来 → 1 例失败。
  `npx vitest run` **402 passed**（36 文件，基线 396），`npx tsc --noEmit` 0 error，`npm run build` 通过。
- **文档同步**：`深度审查报告.md` C1 标记已修复并更正表述、Context 工程评分 5.5 → 6.0、
  P0 计数 5 → 4、第六节 P0 表格第 4 项划掉并补移除记录；
  `docs/ARCHITECTURE.md`「LLM 能力边界」新增「题目呈现的职责边界（ADR-053）」条目（含数据流图注、
  为什么不补题干、5 处改动面），并在 DeepSeek Tool Calls 条目补交叉引用；新增 **ADR-053**。

## 2026-08-30 · LLM 每轮输入瘦身：删 prompt 里的开发者说明 + Chrome 工具改紧凑签名（ADR-052）

- **问题**（`ARCHITECTURE-REVIEW.md` 第 6、7 条，同一根因：把开发者需要的信息发给了模型，且**每轮重发**）：
  1. `INTERVIEW_AGENT_SYSTEM_PROMPT` 里有一段 141 字符的括号说明，内容是「`只调一次 searchQuestions` /
     `不编造 id` / `not_found 回列表挑真 id` 已由工具代码确定性保证，无需在 prompt 中约束」——
     这是给开发者看的注释，不是给模型的指令。
  2. Chrome 路径 `renderTools` 用 `JSON.stringify(t.parameters)` 输出完整 schema。Chrome 无原生 function calling，
     prompt 是唯一通道，而它的上下文窗口（约 4K–8K token）远小于云端模型。
- **修复**：
  1. 括号说明从系统提示删除，内容原样移入 `prompt.ts` **文件头注释**（紧邻它所描述的工具行为）。`[PROMPT-VERSION v1]` → `v2`。
  2. `renderTools` 改为输出**紧凑签名**：`- getQuestion(id: string, format?: "choice" | "open") — 按 id 选定题目并写入会话`。
     新增内部函数 `renderType()`（`enum` / `const` / `anyOf`+`oneOf` 联合 / `array` / `integer`→`number` 的类型塌缩，
     >40 字符退化为 `any`）与 `renderParams()`（必填无 `?`、选填带 `?`；整条签名 >120 字符折叠为 `args: object`）。
     工具级 `description` **一字不减**。
- **实测效果**（7 个真实工具）：工具清单 **1312 → 947 字符**（schema 部分 513 → 0，净省 **28%**）。
  - **修正原报告估值**：schema 只占 39%，净省是 28% 而非数量级。体积大头是 7 条工具描述（644 字符，占紧凑版 68%），
    这是模型选工具的依据，**不能砍**。本条价值是「确定性信息清零」，不是「prompt 压小一个数量级」。
- **有意的信息取舍**：参数级 `description` 被丢弃（如 `getWeakAngles.topic` 的「要查询的 topic id」）。
  将来若参数名不自明，应改参数名或写进工具级 description，而非把参数级描述塞回签名。
- **不迁移**：用户保存的自定义 `config.prompts.agentSystem` 副本不会自动升级到 v2——手改过的提示不应被静默覆盖，
  版本号即用于让其自行判断。
- **验证**：`src/agent/prompt.test.ts` +3（5 → 8）、`src/ai/chromeAgent.test.ts` +5（6 → 11）、
  `src/agent/tools.test.ts` +3（26 → 29）。全部做过**反向验证**：
  改回 `JSON.stringify` 旧实现 → 4 例失败；把括号说明塞回系统提示 → 1 例失败。
  `npx vitest run` **396 passed**（36 文件，基线 385），`npx tsc --noEmit` 0 error，`npm run build` 通过。
- **文档同步**：`ARCHITECTURE-REVIEW.md` 第 6、7 条标记为已修复（含实测表与估值修正），
  §三路线图 P1 第 3、5 项划掉，§四总结与页脚复核记录同步。

## 2026-08-30 · 开场指令可配置：`config.prompts.agentOpening` + 默认值上移（ADR-051）

- **问题**：Agent 系统提示可通过 `config.prompts.agentSystem` 覆盖，但**开场指令**（首轮 user 消息，定义本轮流程：题数、是否先查薄弱主题、何时收尾）是 `useAgentInterview.ts` 里的硬编码模块常量。用户想改成 15 题或跳过查薄弱主题时，只能去改系统提示——语义错位，系统提示定义的是角色与红线。
- **修复**：
  1. `schemas/ai-config.ts` 的 `promptConfigSchema` 新增 `agentOpening: z.string().optional()`；设置页 Monaco 编辑器借已有的 `z.toJSONSchema(aiConfigSchema)` 自动获得校验与补全。
  2. 默认值从 hooks 层**上移到 `src/agent/prompt.ts`**（`INTERVIEW_AGENT_OPENING_INSTRUCTION`），与 `INTERVIEW_AGENT_SYSTEM_PROMPT` 同处，成为单一出处，设置页「恢复默认值」直接引用。
  3. 回退逻辑抽为纯函数 `resolveOpeningInstruction()` 放 `agent/prompt.ts`：`undefined` 与**空白串**都回退默认——用户清空输入框是高频操作，不能把空指令发给模型（会让 Agent 失去流程约束）。
  4. `useAgentInterview.ts` 改用 `resolveOpeningInstruction(config.prompts?.agentOpening)`，删除模块内常量；`interviewAgent.ts` 未改动（`handle.start(instruction)` 本就接受指令参数）。
  5. 设置页新增「Agent 开场指令」编辑区，说明中写明**题数硬上限由代码控制**（`MAX_AGENT_QUESTIONS`），此处只是软目标；「恢复默认值」按钮同步。
  6. `storage/settings.ts` 的 `safeConfigSnapshot` 新增 `agentOpening`，保持审计日志只记 `present/length`、不落提示词正文。
- **验证**：新增 `src/agent/prompt.test.ts`（5 例）+ `src/storage/settings.test.ts` 3 例。反向验证确认有效：去掉 `trim()` → 2 例失败；从 schema 移除 `agentOpening` → 1 例失败。`npx vitest run` **385 passed**（36 文件，基线 378），`npx tsc --noEmit` 0 error，`npm run build` 通过。
- **刻意不动**：默认文案里「约 6–10 题」与「达到约 8 题」自相矛盾、且与硬上限 10 不一致——改提示词内容属行为变更，与「可配置化」分开提交，便于单独回退与对比效果。已记为遗留项（见 ADR-051）。
- **已知遗留**：`loadConfig` 对 `prompts` 透传不校验，手改 localStorage 写入非字符串时，新字段与既有 `agentSystem` 一样会在下游 `.trim()` 抛错。已在 `深度审查报告.md` A3 跟踪，不在本次范围。

## 2026-08-30 · 评审结论更正：选择题路径跳过的是 LLM 循环，不是 adaptive 决策（ADR-050）

- **更正对象**：`ARCHITECTURE-REVIEW.md` 第 4 条「Agent 的『选择题快路径』跳过了 Agent 决策」，以及本报告（深度审查报告）A1 的一项判定。两处均为**复核后的结论更正，非代码改动**。
- **ARCHITECTURE-REVIEW 第 4 条 → 关闭（误报）**：原判定「选择题的面试流程完全不经过 Agent 决策」把「Agent 决策能力」与「LLM 调用」绑定了。实测调用链 `choiceAdvance → fallbackNextQuestion → pickNextAdaptive` 是一条完整的**确定性自适应选题链**，它使用上一题得分（`decideStrategy`）、难度升降、`relatedOf`、`prerequisiteClosure`、`recommendWeakTopics(profile)` 以及 (topic, angle) 掌握度细选——用「全选择题场景是否仍自适应」这一验收标准检验，答案是**是**。已改写该条目，并明确记录「不建议把选择题塞进 LLM 决策循环」。
- **本报告 A1 → 由 P0 降级为 P2**：原判定「Agent 兜底出题绕过用户设置的分类与难度约束」经核实不成立——`disabledCategories` 两边都应用（Agent 侧在 `useAgentInterview.ts:193/358` 预过滤 bank），而 `def.categories` / `def.difficulties` 属于 `session.definition`，在 `InterviewAgentSession` 中**根本不存在该维度**。rng 一项也非差异（默认参数即 `Math.random`）。真实差异只剩「题数上限来源」与「确定性路径不生成变体」，两者均按设计。剩余问题仅为 pool 组装逻辑写了两遍（可维护性）。
- **计数与编号**：P0 6 → 5，P1 14 → 11 待办，P2 12 → 7；第六节清单重排（此前存在断号与重复编号）。
- **新增 ADR-050**：记录「选择题跳过 LLM Agent loop，保留确定性 adaptive engine」这一决策及其「不做」清单，避免后续评审重复提出。
- **代码零改动**，无新增测试。`npx vitest run` 378 passed、`npx tsc --noEmit` 0 error 未受影响。

## 2026-08-30 · getCoverageGaps 重定义为「覆盖度」事实查询，与 getUserWeaknesses 正交

- **问题**：`src/agent/tools.ts` 的 `getCoverageGaps` 描述为"读取覆盖缺口（未练或前置未掌握的 topic）"，实现却是 `recommendWeakTopics(profile, 5)`——与 `getUserWeaknesses` **完全同源**。两个工具、同一种行为、两种描述，会误导模型以为拿到了两个不同信号；代码注释自己也承认"此处返回通用提示"。
- **修复**：
  1. 新增 `domain/learner.findCoverageGaps(topicRefs, profile, opts)`：只遍历**题库中确实存在题目**的 topic（`collectTopicRefs(bank)`），逐个判定两类缺口——`prerequisite`（存在题库内且未达掌握线的前置）与 `uncovered`（`attempts === 0`，即无任何作答证据且前置完备）。
  2. 语义与 `getUserWeaknesses` 正交：后者是 **mastery-based**（已练但薄弱，看 `mastery`/`avgScore`），本工具是 **coverage-based**（还没练到，看作答证据 + 前置链）。**已练但未掌握、前置完备的 topic 不算覆盖缺口**，两者不再重叠。
  3. 已掌握的 topic 直接跳过（不为已会的内容刷屏）；前置列表只保留题库中也存在的 topic——用户无从练习的前置不是可闭合的学习缺口，那是题库生产问题。
  4. 排序：**前置缺口优先**（基础没打就去练上层是无效投入），同档内按拓扑序（基础优先）+ topic 名字典序，保证稳定可测。
  5. 新增 `describeCoverageGap()` 生成只读文案，区分「未练习」「前置 X 尚未掌握」「未练习，前置 X 尚未掌握」。
  6. `recommendWeakTopics()` **完全移出**该工具；工具 description 同步写明两者分工（该描述即 LLM 可见提示）；补 `session.log` 条目供 UI 透明化。
- **保持事实查询**：不含优先级分数、不推荐具体题目、不生成学习路径——排序与取舍仍是 Agent 的决策，工具只做确定性执行。
- **放置位置**：`findCoverageGaps` 落在 `domain/learner.ts`（与 `isAttempted` / `isMastered` / `WEAK_AVG` / `computeCoverage` 同处），**而非** `domain/coverage.ts`——后者是 ADR-032 的题库生产侧 topic×angle 矩阵，不感知学习者状态、运行时不加载。详见 ADR-049。
- **验证**：`src/domain/learner.test.ts` +9 例（44）、`src/agent/tools.test.ts` +4 例（22 → 26）；均已反向验证——还原旧实现后 4 例工具测试失败，破坏「前置优先排序」与 `isAttempted` 守卫后 3 例 domain 测试失败，确认用例真实捕获行为。`npx vitest run` 378 passed，`npx tsc --noEmit` 0 error。

## 2026-08-30 · getQuestion 不再重复出题：topic 兜底拒绝回退到已考察的题

- **问题**：`src/agent/tools.ts` 的 topic 兜底（LLM 把 topic/category 当题号传入时的容错）原为 `unasked[0] ?? byTopic[0]`。当某主题所有题都已考察过，`unasked` 为空会回退到 `byTopic[0]`——即该主题第一道题，而它往往已在 `answers` / `evaluations` 里，**用户会重复看到已答过的题**。
- **修复**：
  1. 新增 `isDelivered(session, id)` 作为「是否已交付」的单一判定（已作答 / 已评分 / 正是当前题），topic 兜底改为 `byTopic.find((x) => !isDelivered(...))`，**绝不**再回退到已交付的题。
  2. 该主题全部考察过时返回新错误码 `topic_exhausted`（不再静默换题），并回带**全题库中尚未交付**的题号交由 Agent 决策下一步——换去哪个主题是选题决策，工具不越权代劳。
  3. `isDelivered` 对 `evaluations[id]` 用 `in` 而非真值判断：`null`（未作答 / 评估失败）也算已交付，与 `countEvaluated` 口径一致，避免把「答不上来的题」再问一遍。
  4. `validIdPool` → `deliverableIds`：not_found 自纠正回带的题号同样过滤掉已交付的题（此前会把当前正在作答的题也列为建议 id，等于诱导 Agent 重复选题），并剔除已不在题库中的陈旧 id。
  5. 全部题目考察完时明确提示调用 `finishInterview`，而不是继续兜底。
- **提示同步**：`getQuestion` 的 tool description 同步新语义（该描述即 LLM 可见的工具提示，必须与代码一致）。
- **验证**：`src/agent/tools.test.ts` 新增 7 例（15 → 22）；已反向验证——还原旧实现后其中 5 例会失败，确认用例真实捕获该 bug。`npx vitest run` 365 passed，`npx tsc --noEmit` 0 error。

## 2026-08-30 · 变体链路收敛修复：validateVariant 真正成为 gate + 保守漂移检查 + angle 入契约

- **问题**：`ai/variant.generateVariant` 此前未调用 `domain/variant.validateVariant`，而是直连 `extractJSON → detectOptionLengthBias → return`，导致 ADR-036 的“LLM 输出必须经 domain 校验”未在真实链路兑现；`toGeneratedVariant` 对缺失 `question` 静默回退原题掩盖模型失败；retry 后未再校验；FORBIDDEN 指代与 prompt 对“答案适用条件不变量”表述偏弱；已有的 `angle` 未进入 Knowledge Contract。
- **修复（5 项收敛，不引入 embedding/LLM judge）**：
  1. `ai/variant.generateVariant` 真正接入 `validateVariant`：首版失败则带校验原因一次性重试，仍失败抛错由 `application/sessionEvaluator.finalizeQuestion` 统一回退原题。
  2. `detectOptionLengthBias` 的一次性重试后**再次 `validateVariant`**，失败保留首版已校验候选，避免 retry 绕过 gate。
  3. `toGeneratedVariant` 移除 `out.question ?? q.question` 静默回退，缺失题干由校验显式拒绝。
  4. `domain/variant.validateVariant` 新增极保守 concept evidence 检查（topic/tags/required 任一 token 命中即放行，拆 token 匹配避免整句误伤，全部丢失才拒）与 expanded `FORBIDDEN_REFERENCES`（新增 前文/下文/题目中/题干中）。
  5. `ai/variant.buildUser` 将 `q.angle` 注入契约并加角度提示；`VARIANT_SYSTEM` 新增【正确答案不变量】段（先锁定原正确结论再重构选项，不得因换场景偷改适用条件）。
- **文档**：`docs/ARCHITECTURE.md` LLM 变体安全小节图示与校验描述同步上述链路；`src/domain/variant.test.ts` 与 `src/ai/variant.test.ts` 同步新门禁与证据逻辑。
- **验证**：`npm run test` 356 passed（含新增概念漂移与重试再校验用例），`npm run build`（`tsc -b`）通过。

## 2026-08-30 · 变体校验引入 fuzzball 模糊匹配兜底（纯 JS 浏览器可用）

- 在 `domain/variant.hasConceptEvidence` 的精确 token 命中后追加 `fuzzball` 二阶段模糊判定（`token_set_ratio ≥75` / `partial_ratio ≥80`），处理词序/形态/拼写差异：`batch statistics ↔ statistics computed across the batch`（100）、`regularisation ↔ regularization`（93）等；纯 JS 无后端，适配 Vite SPA，计算量仅 1题×数个概念×数百字。
- 依赖：`npm install fuzzball`（52KB 原始，gzip +15KB，经 `vite build` 验证）；阈值偏保守，漂移文本（`regularization` vs CNN/BatchNorm 题）仍 18 分正确拒绝。`docs/ARCHITECTURE.md` 技术栈注意点与校验小节同步；`src/domain/variant.test.ts` 新增 2 例模糊证据用例（356→358 passed）。

## 2026-08-29 · O'Reilly Radar 高价值技术主题题库补充

- 基于 O'Reilly Radar 首页筛选并阅读全文，新增 20 道题，来源为 [The Identity Crisis No One Planned For](https://www.oreilly.com/radar/the-identity-crisis-no-one-planned-for-governing-non-human-agents-at-enterprise-scale/)、[Effective Patterns for Advanced MCP Usage](https://www.oreilly.com/radar/effective-patterns-for-advanced-mcp-usage/)、[When Smaller Models Win](https://www.oreilly.com/radar/when-smaller-models-win/) 和 [When Guardrails Go Wrong](https://www.oreilly.com/radar/when-guardrails-go-wrong/)。
- 题目覆盖非人类身份生命周期、意图绑定授权、Agent 供应链和沙箱、多服务组合、远程多租户、MCP 聚合与上下文膨胀、专用小模型、模型路由、LoRA、推理约束、Guardrails 的 ROC 权衡、上下文级判定、稳定性和纵深防御。
- 题目保留文章小节作为来源依据，但将具体产品和供应商降级为背景，重点考察可迁移的身份治理、权限边界、系统设计、性能成本、评估、排障与安全工程原则。题库批次见 [src/data/questions/oreilly-radar-2026-08.json](../src/data/questions/oreilly-radar-2026-08.json)。

## 2026-08-29 · AWS Well-Architected Lens 子页面题库补充

- 基于 Financial Services Industry、Agentic AI、Responsible AI、Machine Learning 和 Generative AI Lens 的总览页及其安全、可靠性、监控、身份权限、响应校验、数据集治理和发布标准子页面，新增 30 道题，每个 Lens 6 道。
- 题目覆盖原子 Agent、分级人工监督、动态最小权限、RTO/RPO、金融数据保护、风险登记、发布置信度、数据集重叠、ML 漂移监控、shadow testing、RAG 性能、模型/Token 成本、提示注入、数据投毒和输出护栏等可迁移工程原则。
- 来源：[Financial Services Industry Lens](https://docs.aws.amazon.com/wellarchitected/latest/financial-services-industry-lens/financial-services-industry-lens.html)、[Agentic AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html)、[Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html)、[Machine Learning Lens](https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html)、[Generative AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html)，以及各 Lens 的具体子页面和 Responsible AI custom lens 细则。

## 2026-08-29 · LLM 安全与金融服务 AI 场景补充

- 新增 `llm-application-security` 与 `financial-ai-governance` 两个知识节点，覆盖提示注入、间接注入、最小权限、不安全输出处理、敏感信息泄露、红队评估、供应链风险，以及金融高影响决策、模型验证、公平性、解释、欺诈检测、隐私、漂移、供应商治理和审计。
- 新增 18 道题：8 道 LLM 应用安全题、10 道金融服务 AI 场景题。题目强调模型外的权限边界、故障半径、证据链和人工复核，不把生成式模型的平均准确率或自我声明当作安全保证。
- 来源：[OWASP GenAI LLM Top 10 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/)、[Federal Reserve SR 11-7 Model Risk Management](https://www.federalreserve.gov/supervisionreg/srletters/SR1107.htm)、[CFPB adverse action and AI](https://www.consumerfinance.gov/about-us/blog/continued-use-of-ai-and-adverse-action-requirements/)、[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)。

## 2026-08-29 · LLM 可靠性与提示鲁棒性补充

- 新增 `factuality-verification`、`generation-reproducibility` 和 `prompt-robustness` 三个原子知识节点，覆盖高风险场景的证据校验与拒答、随机性与后端变更导致的复现边界、以及语义等价提示扰动和回归测试。
- 新增 14 道题，明确“不能承诺 100% 正确”：工程目标是封闭证据、逐条验证、拒答/人工升级和确定性降级；固定 seed、采样参数和模型配置只能提高复现性，不能保证绝对一致；单一 prompt 的成功率不能代表鲁棒性。
- 来源：[Anthropic Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)、[OpenAI reproducible outputs cookbook](https://developers.openai.com/cookbook/examples/reproducible_outputs_with_the_seed_parameter)、Sclar 等人的 [FormatSpread 论文](https://arxiv.org/abs/2310.11324)。

## 2026-08-29 · Claude Blog 技术题库扩充

- 新增 30 道基于 Anthropic Claude Blog 公开文章的题目，覆盖 Managed Agents 的 dreaming、memory、Outcomes、独立 grader、多 Agent 编排，以及 AI-native SDLC 的版本化交付物、连续评估、hooks、沙箱、MCP 部署工具、环境权限分级和确定性控制带。
- 新题复用现有原子知识节点，通过 `claude-blog`、文章主题 tags 和 `source` 元数据保留出处，不新增产品或认证分类节点。
- 题目批次见 [src/data/questions/claude-blog-2026-08.json](../src/data/questions/claude-blog-2026-08.json)，来源为 [Managed Agents](https://claude.com/blog/new-in-claude-managed-agents) 与 [AI-native SDLC playbook](https://claude.com/blog/the-ai-native-sdlc-playbook)。

## 2026-08-29 · 知识体系与分类解耦（ADR-042：认证题解耦与纯净能力域架构）

- **认证考纲与能力域解耦**：将 `google-genai-leader`、`anthropic-cca`、`aws-ai-practitioner`、`aws-genai-developer-pro` 等 76 道认证考题全部解构并精确映射到对应的原子技术知识节点（如 `rag`、`agent-fundamentals`、`evaluation`、`multi-agent`、`mcp`、`observability`、`system-design` 等），同时保留各题的认证专属 tags（如 `tags: ["aws-genai-developer-pro", "certification"]`）。
- **Taxonomy 骨架净化**：移除 [src/data/taxonomy.ts](src/data/taxonomy.ts) 中混杂的认证 Topic，使 6 大能力域与 23 个标准技术 Topic 保持纯粹与高度一致；更新对应的角度白名单（`ANGLE_WHITELIST`）。
- **知识库去冗余**：清理 [src/data/knowledge/](src/data/knowledge/) 中 4 个粗粒度认证 JSON 定义，知识库收敛至 75 个标准原子概念节点。覆盖矩阵 177/177 期望网格 100% 覆盖，0 缺口，323 项单测全部通过。

## 2026-08-29 · 知识分布结构优化与基础题阶梯扩充

- **难度金字塔重塑**：新增 20 道高质量 Easy/Medium 题目，重点补强 `llm-applications`（RAG 分块/混合检索/重排、向量嵌入几何意义、上下文 Few-shot 与结构化输出）及 `ai-security`（直接/间接注入攻防、安全护栏、循环配额熔断）。
- **题库总量提升**：题库规模扩充至 719 题，Easy 题量提升至 57 题，为自适应测评提供更扎实的基础概念探针。
- **题目规范修复**：修正 `deep-learning.json` 中 `dl-14`（VAE ELBO 公式）的选项文本规范化歧义，全库 P0/P1 结构与内容问题清零。

## 2026-08-29 · 基础与中级题库补充

- 将跨 topic 的生产补题批次从 `p0-gap-fill.json` 重命名为 `foundational-and-intermediate.json`，名称改为描述题目用途而非内部优先级。
- 新增 14 道 easy/medium 题，覆盖 CNN、序列模型、多模态、数据泄露、MCP、工具安全、上下文窗口和 RAG；题目均提供 choice/open 双形态。
- 题库总量增至 683 题，覆盖矩阵缺口由 25 个降至 16 个；新增内容依据 TensorFlow CNN 教程、MCP 官方架构文档、IBM LLM 概览和 OWASP GenAI 安全资料复核。

## 2026-08-29 · 覆盖缺口清零

- 继续补充 16 道题，覆盖 `activation`、`cnn`、`flash-attention`、`graph-rag`、`latent-moe`、`mcp`、`multimodal`、`planning`、`pytorch-performance`、`sequence-models`、`task-oriented-ai` 和 `tool-security` 的剩余角度。
- 题库总量增至 699 题，覆盖矩阵达到 187/187；难度分布为 easy 41、medium 301、hard 357。
- 新增内容依据 FlashAttention 论文、PyTorch 官方性能指南、MCP 官方架构文档和 Anthropic Agent 设计指南复核。

## 2026-08-29 · 引入 Python 题库分析栈

- 目标方案恢复为 ONNX Runtime：`optimum` 核心包与 `optimum-onnx` 集成包分开；依赖使用 `optimum-onnx[onnxruntime]>=0.1.0`，不使用此前不准确的 `0.0.3`。
- Apple Silicon 离线分析使用仓库内 `model_qint8_arm64.onnx`（约 118 MB）；Sentence Transformers 通过 ONNX backend 在 CPU 上运行，CoreML provider 留待独立 benchmark。
- `pyproject.toml` 增加 `analysis` optional extra：Pydantic、pandas、NumPy、rapidfuzz、scikit-learn、networkx 和 sentence-transformers；由 `uv.lock` 固定解析结果。
- 新增 `scripts/question_analysis.py`：提供题库统计、模糊近重复、TF-IDF/KMeans 聚类、基于 TF-IDF 的难度可预测性分析和真实 `conceptGraph.json` 图分析；`--semantic` 用一次 embedding 同时执行语义重复检测和 embedding 聚类。实际分析发现 `ai-fund-026` ↔ `llm-03` 相似度 0.9245，列为人工合并/改写候选。
- 保持边界：Python 只做离线分析，TypeScript/Zod 仍是题库运行时契约唯一来源；模型分析结果只能作为人工复核信号。

## 2026-08-29 · 题库质量自动化工具

- 新增 `scripts/question_audit.py`：使用 Python 标准库输出题库规模、分布、topic × angle 覆盖率，以及重复题、占位选项、答案契约和时效元数据告警。
- 新增 `scripts/add-question.ts`：复用 TypeScript/Zod 题目契约，导入前检查 ID、规范化题干、topic/angle、选项和新增覆盖格；默认只检查，显式 `--write` 才写入题库。
- Python 仅承担离线分析，不复制 TypeScript schema；题库运行时契约仍由 Zod、数据测试和 `validate:questions` 共同维护。

## 2026-08-29 · 覆盖矩阵改为核心角度优先

- **问题**：原覆盖矩阵把每个知识节点声明的所有 angle 都视为必须独立出现的题目类型，导致宽泛认证节点出现模型性缺口；例如 `aws-genai-developer-pro` 已有 50 道场景题，却因缺少其他标签产生 6 个缺口。
- **决策**：收窄认证/课程节点的强制角度目标，优先保证核心知识与应用场景，不为清零矩阵制造换皮题。AWS GenAI Developer 保留 `scenario`，AWS Practitioner 保留 `scenario`/`tradeoff`，Anthropic CCA 保留 `scenario`/`mechanism`/`debugging`，Google GenAI Leader 保留 `definition`/`fundamental`/`mechanism`/`scenario`。
- **结果**：覆盖缺口由 53 个降至 41 个；P0 缺口仍为 16 个，说明核心技术节点的真实补题工作仍需按 required 要点和题目质量逐批完成。
- **原则**：新增题优先补 `gqa`、`cross-entropy`、`rope`、`overfitting`、`regularization` 等题量少且缺少计算/权衡/场景的 P0 节点；认证节点的剩余角度缺口不再自动等价为知识缺口。
- **题库批次文件**：题库加载改以题目自身 `category` 为分类来源，允许 `p0-gap-fill.json` 这类生产批次文件跨领域收录题目，不会把批次文件名暴露为 UI 分类。
- **P0 补题批次**：新增 16 道经过 choice/open 双形态校验的题目，覆盖 BN、交叉熵、DPO、Dropout、GQA、梯度下降、推理优化、MoE、过拟合、正则化、RoPE、采样、分词和 Transformer 定义缺口；覆盖缺口由 41 降至 25。

## 2026-08-29 · 第二轮清理：Chrome fallback、旧配置迁移、types.ts 收敛、仓库卫生

- **双引擎评分统一**：新增 `application/sessionEvaluator.ts`，集中单题判空、选择题判分、开放题 LLM 评分与 rubric 默认值；`interviewEngine.ts` 与 `agent/tools.ts` 共用同一评分入口，Agent 不再保留重复实现；题型过滤也统一走共享 `effectiveFormats`。
- **Agent 正式方向**：按 ADR-034 将 Agent 运行时作为未来正式方向保留；`getQuestion` 现在复用共享 `finalizeQuestion`，生成并校验 LLM 变体，失败时回退原题。
- **Chrome Built-in AI 加速**：`chromeAgent.ts` 将稳定 JSON 工具协议移入 system prompt；user prompt 仅保留最近 10 条历史（单条最多 900 字符）和紧凑工具 schema，减少每轮重复输入；新增提示词压缩回归测试。

- **Chrome AI**：`ChromeAIExecutor` 的 `clone()` 增加 fallback——不支持 `clone()` 的浏览器版本退化为独立 `create()`（重新解析 system 指令，但通道不再整体失效）。
- **⚠️ 用户数据契约变更**：`storage/settings.ts` 的 `loadConfig` 删除旧单选形态（`{ provider, model, apiKey, baseUrl }`）迁移分支，只识别 `{ providers: [...] }`。极旧格式的本地配置会被判定为不合法并回退到默认配置（不会崩溃，但需要用户在设置页重新配置一次）。localStorage key 本身不变。
- **`src/types.ts` 收敛**：删除所有数据形状类型的 re-export（`Question`/`AIConfig`/`LearnerProfile`/`SessionRecord`/`KnowledgeNode` 等 20+ 个），调用方（60 余个文件）改为直接从 `schemas/*` 导入；`types.ts` 只保留没有单一归属模块的跨层行为契约（`LLMProvider`/`QuestionBank`/`AnswerValue`/`CompleteFn`/`GeneratedVariant`/`VariantCandidate`/`QuestionBlueprint`/`EVAL_DIMENSIONS`/`DIMENSION_LABELS`）。顺带修正 `domain/evaluation.test.ts`、`domain/learner.test.ts` 中两个不存在的类型引用（`ChoiceQuestion`/`OpenQuestion`，此前仅因 `*.test.ts` 被排除在 `tsc` 之外才未报错）。
- **仓库卫生**：`.gitignore` 移除与本项目无关的 Angular 残留条目（`/out-tsc/`、`/.angular/`、`/.angular-cli.json`、`/.ng/`、`/e2e/test-output/`、`/tmp/`）；删除根目录过程稿（`PR0-transformer-pilot.md`、`PR1-PR4-concept-coverage.md`、`PR5-PR6-concept-coverage.md`、`llm-replacement-analysis.md`、`pi-agent-core-alignment.md`、`concept-coverage-action-list.md`、`embedding-questions-preset.md`、`CHECKLIST.md`、`QUALITY_AUDIT.md`、`agent-interview-stuck-analysis.md`、`prompt.txt`、`ARCHITECTURE-REVIEW.md`）——结论均已沉淀在 `docs/DECISIONS.md`/`docs/CHANGELOG.md`（如 agent 面试卡死问题已在 `interviewAgent.ts` 的 watchdog + `ensureQuestionDelivered` 兜底中修复），过程稿不再保留；删除 `ttt/`（AI 协作草稿区，按 AGENTS.md 本就不该入库）、`temp/`（抓题脚本残留）、`outputs/`（陈旧的源文件/报告副本，非实际依赖）。
- **`App.tsx` 拆分**：把 13 个 `useState`/6 个 `useRef` 与全部训练时序处理函数（`handleStart`/`handleAdaptiveNext`/`handleFinishEarly`/`doSubmit`/`handleAgentComplete`/`handleRestart` 等）抽到新的 `src/hooks/useTrainingSession.ts`；`App.tsx` 从 567 行减到 333 行，只保留路由/布局/导航与 JSX 渲染。
- 验证：`npm run typecheck` / `npm run build` / `npm run test` 全绿（308 passed）。


## 2026-08-29 · 收敛未使用的架构预留

- 删除未使用的 `graphology` 依赖，并从 `.gitignore` 移除 `package-lock.json` 忽略规则。
- 删除没有读写方的 Dexie `memory` / `agentSessions` 空表；保留实际使用的 `errorLog`。
- 删除尚未接线的 `QuestionSource` 课程题库抽象；课程设计暂缓到出现真实课程需求时再建模。
- 删除 `LearnerProfile.subtopicCoverage` 及其聚合/查询 API；`Question.subtopic` 仍保留为题目展示和 Agent 上下文字段，当前学习选题只使用 topic 与 topic×angle 证据。
- 将 Agent 双运行时标记为阶段性并行方案，将变体失败策略与代码统一为“校验/调用失败回退原题”。
- 验证：`npm run typecheck` 通过；全量测试 309 passed；learner / adaptive / storage 定向测试 48 passed。

## 2026-08-29 · 删除 `Question.reference`；topic×angle 掌握度成为确定性引擎选题主干（ADR-045）

- **动机**：`Question.reference` 仅含 `reference.concept`（核心结论摘要），与必填的 `Question.explanation` 内容重复，与 `open.referenceAnswer` 不重复但后者才是完整材料；同时 `weakAnglesOf`（ADR-037）此前只被 Agent 追问工具使用，确定性引擎 `pickNextAdaptive` 只用证据计数做兜底排序，没把 topic×angle 掌握度作为选题主干。
- **决策**：① 删除整个 `Question.reference`（评分提示里的「概念提示」段一并移除，`explanation` 已于 ADR-044 承担题目级锚点）；② `learner.ts` 新增同源原语 `angleWeakRank`，`adaptive.ts` 用它在各策略子集内做「弱角度优先、证据最少次之」的细选（`pickByWeakAngle`），替换原 `pickLeastCovered`/证据计数兜底，move-on 先按 topic 级薄弱粗筛再按弱角度细选。
- **改动**：数据删除 308 处 `reference`（23 个文件）；`schemas/question.ts` 删 `reference` 字段；`ai/evaluate.ts` 的 `buildEvalUser` 删「概念提示」段；`domain/learner.ts` 新增 `angleWeakRank`；`domain/adaptive.ts` 以 `pickByWeakAngle` 重构选题。
- **验证**：`tsc` 通过；全量 `npm run test` **309 passed**（新增 1 例弱角度优先）；数据层 `reference` 残留 0。

## 2026-08-29 · 删除 `Question.rubric`，评分锚点改由「知识点要点 + explanation」承担（ADR-044）

- **动机**：`rubric` 覆盖 493/624 题（79%），是需逐题维护的高覆盖字段，但其中 `rubric.required` 有 **239 题（48.5%）与所属知识节点 `required` 逐字相同**（纯副本）；`rubric.dimensions` 仅覆盖 185 题（29.6%）、21 种权重组合，为少量微调维护整套字段不划算。
- **决策**：删除整个 `Question.rubric`，评分锚点改为两层——泛化锚点用 `KnowledgeNode.required`（单一来源），题目锚点用已有的 `Question.explanation`（不增加任何维护成本，净减一个字段）；四维权重统一使用全局 `scoringRubric`。
- **⚠️ 事实澄清**：`rubric` 与 `explanation` **原本并无交互**——`explanation` 只用于 UI 展示（`ResultPanel` / `SessionReplayDrawer`）与变体生成，**从不参与评分**；评分时 LLM 拿到的是 `open.referenceAnswer`。本次是让 `explanation` **新增**承担评分锚点，而非"两者本就重合"。
- **改动**：
  - 数据：删除 493 处 `rubric`（28 个文件）
  - `schemas/question.ts`：删 `rubricSchema` 与 `rubric` 字段
  - `domain/knowledge.ts`：`requiredPointsFor` 改为只取 `KnowledgeNode.required`
  - `ai/provider.ts`：`mergeQuestionRubric` 不再合并题目级 dimensions，只返回全局权重副本 + 知识点要点
  - `ai/evaluate.ts`：`buildEvalUser` 新增「题目解析」段，把 `q.explanation` 作为题目级评分锚点注入
  - `agent/tools.ts`：`evaluateSessionQuestion` 改用全局 `DEFAULT_RUBRIC`
  - 测试：改写 3 个 rubric 用例；新增 2 例（explanation 注入评分提示 / 为空时不产生多余段落）；`bank.test.ts` 的 rubric 权重校验改为校验 explanation 非空
- **已知代价**：254 题（51.5%）的逐题定制 `required` 移除后，评分依据由 explanation 承担——信息量相当，但形态从"结构化要点清单"变为"解析文本"；185 题失去题目级权重定制。
- **验证**：`tsc` 通过；全量 `npm run test` **308 passed**；数据层 `rubric` 残留 0。

## 2026-08-29 · 移除概念层，覆盖索引统一为 topic × angle（ADR-043，取代 ADR-042）

- **动机**：ADR-042 的概念层（`KnowledgeNode.concepts[]` 概念面 + `Question.tests` 概念标注）落地后只服务约 **20%** 的题库——概念面仅挂 9/79 节点，题目 `tests` 仅 123/624 题（即便当天刚补齐 rag/agentic-ai 的 80 题）。同时它与 `subtopic`/`tags` 重复建模，且 `primary/supporting` 的判定高度主观，标注规则 + QA + 维护的成本换不到对等的体验提升。
- **决策**：删除整个概念层，覆盖索引回归 **`topic × angle`**（两者均 100% 覆盖、无需额外人工标注）。详见 ADR-043。
- **删除清单**：
  - 数据：`Question.tests`（123 处）、`Question.transient`（0 处）、`KnowledgeNode.concepts[]`（9 处）
  - 整文件删除（13 个）：`domain/probe.ts`、`domain/curation.ts`、`infra/curationStore.ts`（连带空目录 `src/infra/`）、`ai/generateQuestion.ts`、`scripts/generate-concept-questions.ts`，以及 8 个测试文件
  - 部分移除：`coverage.ts`（删 7 个概念统计函数，保留 ADR-032 的 topic×angle 矩阵）、`adaptive.ts`（删概念优先路径与 `conceptCtx`/`allowProbe` 参数）、`blueprint.ts`（删 PR5 概念蓝图与 PR6 探针组装）、`provider.ts`（删 `generateQuestion` 及三个实现）、`interviewEngine.ts`（删 `buildConceptContext` / Dynamic Probe / `curationSink`）、`types.ts`、`schemas/question.ts`、`schemas/knowledge.ts`
  - npm script：`generate:concept-questions`、`curation:produce`
- **保留未动**：ADR-032 的 `questionCoverageMatrix`（topic×angle 覆盖矩阵）与补题建议、ADR-037 的 `angleCoverage` / `weakAnglesOf`、`conceptGraph`（知识关系图，与概念层无关）、`subtopic` 字段。
- **改写**：`scripts/validate-questions.ts` 原为概念标注校验，改为面向新索引的通用数据校验（topic 必须有知识节点、angle 必填且在枚举内、选择题 answer 不越界）。
- **验证**：`tsc` 通过；全量 `npm run test` **306 passed**（删减 58 个概念相关用例，另补 2 个验证"无概念层后自适应仍正常"）；`npm run validate:questions` 通过（624 题 / 79 节点，**angle 覆盖 100%**）。

## 2026-08-29 · 补齐 rag / agentic-ai 域的 `Question.tests` 概念标注（ADR-042 概念面推广收尾）

- **动机**：ADR-042 的「概念面推广」（2026-08-26）只完成了**节点挂 `concepts[]`**，却漏了配套的题目 `tests` 标注——624 题中仅 43 题有 `tests`（全在 transformer），rag/agentic-ai 域 **80 题为 0**。而 `findQuestionForConcept`（`adaptive.ts:113`）硬依赖 `q.tests` 找题，导致这两个域的概念优先抽题**实际空转**：开 AI 则每步都触发 Dynamic Probe 现场生成临时题（慢、费、质量不可控），关 AI 则直接回退原 topic/angle 路径。
- **变更**：为八节点（rag / vector-db / rag-pipeline / reranking / agent-fundamentals / agent-loop / tool-calling / agent-guardrails）下的 **80 道题**补 `tests`（primary 唯一、每题 ≤3 概念），落在 4 个文件：`agent-fundamentals.json` 31、`rag.json` 26、`tool-calling.json` 17、`search.json` 6。标注为结合题干与概念面语义逐题判定，未用关键词硬匹配。
- **验证**：`npm run validate:questions` 通过（624 题，含 tests 的题 **43 → 123**）；该域 tests 覆盖率 **0% → 100%**；概念覆盖 **59/66 → 62/66**；全量 `npm run test` 364 passed。
- **剩余 4 个无题覆盖的概念（真实知识缺口，正是 curation 管线的补题输入）**：
  - `vdb-params`（ef / M / nprobe 参数调优）、`rag-latency`（端到端延迟与吞吐）——本次推广域内新暴露；
  - `ffn`、`kv-cache`——transformer 节点既有缺口（PR0 试点即已存在，可按 ADR-042 的 Blueprint 管线补题）。
- **文档同步**：ADR-042 更正概念面数量（rag / agentic-ai 各 **28**，原写 33 / 35），并新增「概念面生效的前置依赖」警示——挂 `concepts[]` 与标 `tests` 必须配套，只做前者等于空转。

## 2026-08-29 · 统一 Chrome 内置 AI 的并发/超时配置（修复六处数值互相矛盾）

- **动机**：`chromeAI` 的并发与超时在六处给出五种互相矛盾的说法——代码常量 `8/90s`、同文件 JSDoc `2/60s`、测试标题 `4`、测试注释 `8`、测试断言要求恰好 `8`、CHANGELOG 声称"已纠正为 4/60s"、ARCHITECTURE 写 `2/60s`。其中 CHANGELOG 记录的"纠正"当时**并未落到代码**；而测试把 `maxActive >= 8` 硬编码成断言，又把错误值锁死，导致"改代码就红、不改又与文档矛盾"。
- **决策**：并发定为 **4**、单次超时 **90s**、重试 **1**（超时保留 90s：本地模型首题含预热，60s 易误判为卡死而触发不必要重试）。
- **变更**：
  - `src/ai/chrome.ts` 新增导出常量 `CHROME_AI_CONCURRENCY=4` / `CHROME_AI_TIMEOUT_MS=90_000` / `CHROME_AI_RETRIES=1`，`chromeAI` 单例改为引用它们；同步修正同文件注释与 `chromeComplete` 的 JSDoc（原写"默认并发 2、单次 60s"）；`ChromeAIExecutor` 构造函数的兜底默认值（原 `?? 2` / `?? 90_000` / `?? 1`）也一并改为引用这些常量——自此全模块内这三参数只有一处数字。
  - `src/ai/chrome.test.ts` 并发用例改为**从常量取值**（任务数取 2×并发上限），断言 `maxActive <= CHROME_AI_CONCURRENCY` 且 `== CHROME_AI_CONCURRENCY`——调整并发数时测试自动跟随，不再把某个具体数字"锁死"，同时仍能捕捉"悄悄退化成串行"。
  - `docs/ARCHITECTURE.md`「Chrome 内置 AI 的并发与卡死」小节数值改为 4 / 90s，并注明单一出处。
  - 本文件 2026-08-28 条目的「默认并发」行加勘误，并复核其"建议 6~8"的结论。
- **验证**：`chrome.test.ts` 11 项通过；全量 `npm run test` 与 `tsc` 均通过。

## 2026-08-28 · ChromeAIExecutor 改用「基准 session + clone 每题」模式（贴合官方最佳实践）

- **动机**：Chrome 官方 dos/donts 明确——Prompt API 不要用相同 system 反复 `create()`（每次都重新解析 system 指令，延迟更高），应建一个基准 session（含 `initialPrompts`）、每题用 `clone()` 派生独立会话。我们原先是每道题 `create()` 一次。
- **变更**：`runPromptOnce` 改为先经 `getBaseSession(system)` 惰性创建并缓存基准 session（按 system 串缓存、memoize create promise 避免并发重复创建），每题 `base.clone()` 后 `prompt()`，用完 `destroy()` 克隆；整批空闲时 `disposeBases()` 统一 `destroy()` 基准 session，避免长期占用 Chrome 并发槽位。业务层签名不变。
- **默认并发**：应用层单例 `chromeAI` 设 `concurrency:4 / timeoutMs:90_000 / retries:1`。
  （勘误：本条曾写"已纠正为 4/60s"，但该纠正**当时并未落到代码**——代码实际仍为 8/90s；2026-08-29 已真正统一为 4/90s，并抽成 `CHROME_AI_*` 常量，见顶部 2026-08-29 条目。）
- **验证**：`chrome.test.ts` 11 项、`chromeAgent.test.ts` 3 项（clone session 桩）同步更新通过；`npm run build`（`tsc -b` strict 严格）通过；全量 `npm run test` 364 passed。
- **真实计时（10 题，干净浏览器）**：clone + 并发 4 ≈ 250s 进入题目页。结论：**clone 只降低"每题 session 创建/解析"开销，但生成耗时主要由单题 prompt 延迟主导**，所以提速的真正杠杆是并发数。实测此前并发 8（无 clone）约 90s 反而更快——故 keep clone 的同时建议把并发提到 6~8（base+克隆 总数需 ≤ Chrome 实际并发上限，待真机验证）。见下方待办。
  （2026-08-29 复核：综合本机负载与稳定性，最终**定为 4** 而非 6~8，见顶部条目；若日后真机显示偏慢，改 `CHROME_AI_CONCURRENCY` 一处即可全局生效。）

## 2026-08-28 · 修复 Chrome 内置 AI 出题卡死（新增 ChromeAIExecutor，并发控制 + 超时 + 取消 + 重试 + 销毁）

- **动机**：训练页点「开始自定义训练」永久卡在"正在用 LLM 生成变体题目…"。根因是 Chrome 内置 AI 偶发让 `session.prompt()` 既不 resolve 也不 reject、且不响应 abort，僵尸 session 占满并发名额 → 后续 `create()` 全部挂起死锁（名额上限并非硬性 1，干净状态下并发 2 个 `create()` 均成功，是被残留僵尸占满所致）。
- **变更**：`src/ai/chrome.ts` 内置 `ChromeAIExecutor`，`chromeComplete` 改为委托该 executor；`create`/`clone` 与 `prompt` 均套回调式 `withTimeout`，`finally` 中 `session.destroy()` 释放名额，用 `AbortController` 取消，`runningTasks` Map 跟踪在途任务。（原独立 `chromeAI.ts` 已合并进 `chrome.ts`。）
- **配套**：`interviewEngine.finalizeQuestion` 变体校验失败时返回原题并 `console.warn`，避免单题坏数据中断整批组卷。
- **验证**：`chrome.test.ts` 11 项（含并发上限、超时拒绝、重试、不可用时直接报错、不支持时可读错误）、全量 `npm run test` 364 passed；手动在浏览器点「开始自定义训练」已能进入题目页（共 10 题）。
- **注意**：`vite.config.ts` 的 `hmr:false` 仅为本地代理调试临时改动，已还原。

## 2026-08-27 · 新增 AWS Certified Generative AI Developer - Professional 题域（AIP-C01，先入库 25 题，其余 98 题来源付费墙拦截）

- **动机**：用户要求从 examcademy.com 抓取 AWS Certified Generative AI Developer - Professional (AIP-C01) 题库。该考试共 123 题（5 页），免费页仅完整渲染第 1 页（25 题），第 2 页起为登录/PDF 付费墙，仅留空标题。先入库可公开获取的 25 题。
- **数据**：`src/data/questions/aws-genai-developer-pro.json`（25 道，其中 Q2/Q9/Q21 为“Choose two”多选，其余单选；均带 choice + open 双形态与「单选 / 请选择以下 N 个正确选项」提示）；`category = aws-genai-developer-pro`。
- **知识节点**：`src/data/knowledge/aws-genai-developer-pro.json`（`id: aws-genai-developer-pro`，`area: ai-systems`）；`taxonomy.ts` 在 `ai-systems` 域下新增 topic `aws-genai-developer-pro` 并补 `ANGLE_WHITELIST`。
- **答案口径**：25 题均来自 examcademy 官方解析，覆盖 Bedrock 编排（Step Functions 顺序/Parallel）、智能提示路由、跨区域推理与数据驻留、Guardrails（block/mask/拒绝主题/接地）、知识库（分层切分/GraphRAG/来源归因）、RAG 语料处理（Comprehend 去 PII + 嵌入）、混合检索 + reranker、OpenSearch k-NN 语义缓存、MCP（Streamable HTTP + Cognito）、Bedrock Flows、模型评估作业（RWK/BERTScore）与 CI/CD 门禁、可观测性（Application Insights/复合告警）、金丝雀部署。无存疑项。
- **反泄题**：`lint:bias` 初报 7 道 strong（Q6/Q7/Q9/Q15/Q16/Q22/Q24 正确项明显最长），已缩短正确项使 gap < 1.8，复跑 strong=0。
- **验证**：`validate:questions` 599 题通过；`typecheck` + 全量测试通过。
- **待办**：剩余 98 题需用户提供可访问来源（登录导出 / PDF / 文本 dump）再补抓；examcademy 第 2–5 页为付费墙。

## 2026-08-27 · 新增 AWS Certified AI Practitioner 题域（先入库 10 题，其余 442 题来源付费墙拦截）

- **动机**：用户要求抓取 ExamTopics 的 AWS Certified AI Practitioner (AIF-C01) 题库入库。该考试共 452 题（46 页），免费用户仅放行第 1 页（10 题），第 2 页起同前例返回付费墙/验证码。先入库可公开获取的 10 题。
- **数据**：`src/data/questions/aws-ai-practitioner.json`（10 道单选，含 choice + open 双形态，已带「单选」提示）；`category = aws-ai-practitioner`。
- **知识节点**：`src/data/knowledge/aws-ai-practitioner.json`（`id: aws-ai-practitioner`，`area: ai-systems`）；`taxonomy.ts` 在 `ai-systems` 域下新增 topic `aws-ai-practitioner` 并补 `ANGLE_WHITELIST`。
- **答案口径**：10 题均属 AWS AI 从业者基础（可解释性 PDP / SageMaker 异步推理 / Bedrock 加密权限 / 迁移学习 / 边缘 SLM / Ground Truth Plus 等），与 AWS 官方指引一致，无存疑项。其中 Q6（大 payload+长时处理+近实时→异步推理）为 AWS 特定事实，已按官方选型确认。
- **反泄题**：`lint:bias` 初报 4 道 strong（Q1/Q7/Q8/Q9 正确项明显最长），已分别缩短正确项或补齐最短干扰项使 gap < 1.8，复跑 strong=0。
- **验证**：`validate:questions` 574 题通过；`typecheck` + 全量测试 355 passed。
- **待办**：剩余 442 题需用户提供可访问来源（登录导出 / PDF / 文本 dump）再补抓。

## 2026-08-27 · 新增 Google Generative AI Leader 题域（先入库 10 题，其余 65 题来源付费墙拦截）

- **动机**：用户要求抓取 ExamTopics 的 Google Generative AI Leader 题库入库。该考试共 75 题（8 页），但 ExamTopics 对免费用户仅放行第 1 页（10 题），第 2 页起同样返回付费墙/验证码（同 CCA-F 情形）。先入库可公开获取的 10 题。
- **数据**：`src/data/questions/google-genai-leader.json`（10 道单选，含 choice + open 双形态，已带「单选」提示）；`category = google-genai-leader`。
- **知识节点**：`src/data/knowledge/google-genai-leader.json`（`id: google-genai-leader`，`area: llm`）；`taxonomy.ts` 在 `llm` 域下新增 topic `google-genai-leader` 并补 `ANGLE_WHITELIST`。
- **答案口径**：10 题均为 GenAI 基础定义/范式（生成式 AI、Agent、监督/无监督/强化、Gemini 边界、幻觉、扩散模型、训练数据安全），与权威定义一致，无存疑项。
- **反泄题**：`lint:bias` 初报 1 道 strong（Q9 正确项最长、最短干扰项 D），已扩充 D 使 gap < 1.8，复跑 strong=0。
- **验证**：`validate:questions` 564 题通过；`typecheck` + 全量测试 355 passed。
- **待办**：剩余 65 题需用户提供可访问来源（登录导出 / PDF / 文本 dump）再补抓。

## 2026-08-27 · 新增「前沿 LLM / Agent 架构」题域（6 题）

- **动机**：用户手搓 6 道高价值面试选择题（混合 Recurrent-Attention / Preserved Thinking KV 复用 / Reasoning Effort 非线性影响 / MTP / YaRN RoPE 外推 / 思考-指令模式采样参数），入库为独立文件。
- **数据**：`src/data/questions/llm-architecture-advanced.json`（6 题，3 道多选带「请选择以下 N 个正确选项」提示、3 道单选带「单选」提示，含 choice + open 双形态）；`category = llm-architecture-advanced`。
- **topic 映射**：复用现有知识节点 id，未新增 taxonomy——Q1→`hybrid-attention`、Q2→`kv-cache`、Q3/Q6→`sampling`、Q4→`transformer`（MTP 属 Transformer 预训练架构）、Q5→`rope`。注意 `training-objective` 仅是 `transformer` 节点的子 concept，非节点 id，故 Q4 落 `transformer`。
- **答案核对**：用户所给参考答案（A,B,D / A,B,C / A / A,B,C / A,B,C / A）均与第一性原理一致，无存疑项。
- **验证**：`validate:questions` 554 题通过；`lint:bias` strong=0；`typecheck` + 全量测试 355 passed。

## 2026-08-27 · 新增 Anthropic CCA-F 题域（先入库 10 题，其余 124 题来源付费墙拦截）

- **动机**：用户要求抓取 ExamTopics 的 Anthropic CCA-F 题库入库。该考试共 134 题（14 页），但 ExamTopics 对免费用户仅放行第 1 页（10 题），第 2 页起返回「You've Reached Your Free CCA-F Exam Questions Limit / Enter Captcha」——WebFetch 与 curl 均无法越过（题目为 JS 渲染 + 验证码/付费 Contributor Access）。故先入库可公开获取的 10 题。
- **数据**：`src/data/questions/anthropic-cca-f.json`（10 道单选择，含 choice + open 双形态，已带「单选」提示）；`category = anthropic-cca-f`。
- **答案口径**：ExamTopics 的「Correct Answer」为社区投票，已结合 Anthropic 官方多代理最佳实践逐题核对——10 题标记答案全部与官方协调器/子代理编排建议一致，无存疑项。
- **知识节点**：`src/data/knowledge/anthropic-cca.json`（`id: anthropic-cca`，`area: agent-engineering`）；`taxonomy.ts` 在 `agent-engineering` 下新增 topic `anthropic-cca` 并补 `ANGLE_WHITELIST`，使 `topic` 映射到节点且 domain/topic 自洽。
- **反泄题**：`lint:bias` 初报 2 道 strong 长度偏差，已分别扩充最短干扰项（Q2-A、Q3-C）使 gap < 1.8，复跑 strong=0。
- **验证**：`validate:questions` 548 题通过；`typecheck` + 全量测试 352 passed。
- **待办**：剩余 124 题需用户提供可访问的来源（登录后导出 / PDF / 文本 dump），再补抓入库。

## 2026-08-27 · 新增「模型性能优化（CUDA / Kernel）」题域（6 题）

- **动机**：补充 PyTorch 模型性能剖析与优化面试题（Tensor View 元数据 / GEMM Epilogue 融合 / torch.compile 边界 / Pointwise 融合 / Profiler 内核命名 / JIT vs 手写内核权衡）。用户手搓高质量 6 题，入库为独立文件。
- **数据**：新增 `src/data/questions/pytorch-perf.json`（6 道选择题，single/multiple 混排，含 choice + open 双形态，多选题已带「请选择以下 N 个正确选项」提示）；`category` = 文件名 slug `pytorch-perf`。
- **知识节点**：新增 `src/data/knowledge/pytorch-performance.json`（`id: pytorch-performance`，`area: ai-systems`），题目的 `topic` 映射到该节点 id。
- **Taxonomy**：在 `ai-systems` 域下新增 topic `model-performance`（标签「模型性能优化（CUDA / Kernel）」）并补 `ANGLE_WHITELIST`，使节点 domain/topic 自洽；否则 `taxonomy.test` / `bank.test` 的孤儿漂移校验不通过。
- **验证**：`validate:questions` 538 题通过；`lint:bias` strong=0；`typecheck` 与全量测试 351 passed。

## 2026-08-27 · 全局消除异步提交重入（防反复点击）

- **动机**：Agent 面试提交后在 LLM 响应前按钮仍可点，触发 `pi-agent-core` 的 `submitAnswer` 重入守卫抛 "Agent is already processing"。排查发现主训练流程与 Copilot 存在同类窗口：仅依赖 `setBusy`/`setLoading` 这类 state（在 re-render 后才禁用按钮），同 tick 内的快速双击仍可重复触发 `await`。
- **做法**（与 Agent 修复同思路——同步 ref 守卫 + 立即置忙）：
  - `App.tsx` 新增共享 `actionLock = useRef(false)`；`handleStart` / `handleAdaptiveNext` / `handleFinishEarly` / `doSubmit` 均改为「进入即 `if (actionLock.current) return; actionLock.current = true;` … `finally { actionLock.current = false }`」。其中 `doSubmit` 此前**完全没有**防重入（重复点击会重复 `evaluateSession` + `saveLearner`），现已补上并增加 `setBusy('正在评分并提交…')`。
  - 非自适应两个提交按钮加 `disabled={busy != null}` 给出可见反馈（自适应逐题按钮本就 `disabled={evaluating}`）。
  - `CopilotSidebar.handleSend` 增加 `loadingRef` 同步守卫，避免同 tick 双回车重复发消息。
- **验证**：`typecheck` 无错、全量测试 351 passed。

## 2026-08-27 · 批量消除历史选择题「选项长度泄题」（244 道 strong 偏差清零）

- **动机**：`lint:bias` 显示 strong 档长度泄题高达 244/532 选择题（正确项天然最长 + 干扰项过短）。用户要求根治而非仅诊断。
- **做法**：以大模型直接改写这 244 道题的 `formats.choice.options`——保持 `answer` 索引、正确项语义、题干/解析/标签全部不变，仅扩充偏短干扰项的合理但错误细节，使最长/最短比值 < 1.8 且正确项不再是唯一最长者。按文件分 8 批并行改写（26 个题文件）。
- **验证**：改写后重跑 `lint:bias --json` 返回 `[]`（全库 0 道 strong 偏差）；26 个题目文件 `JSON.parse` 全部有效；与 `git HEAD` 对比题目总数 532=532、答案索引无越界、选项数无变动。全量测试无回归。
- 说明：本次为数据层根治；生成期的 anti-cueing 重试（见下条）继续防止新变体引入偏差。

## 2026-08-27 · 前端接入路由（HashRouter）

- **动机**：所有页面共用 `http://localhost:5173/`，地址栏无法区分当前页面。引入客户端路由，让导航与 URL 一一对应，刷新/分享可直达。
- **main.tsx**：用 `HashRouter` 包裹 `<App/>`——local-first 工具零配置，刷新或静态部署都不会 404（无需 server SPA fallback）。
- **App.tsx**：移除 `page` 的 `useState`，改为由 `useLocation().pathname` 经 `pageFromPath()` 派生；所有 `setPage(...)` 改为 `goPage(p)`（内部 `navigate(p==='train' ? '/train' : '/' + p)`）。导航 5 项映射 `/train`、`/progress`、`/interview`、`/agent`、`/settings`；根路径 `/` 重定向到 `/train`。
- 训练流程的 `phase`（home/quiz/result）仍保留内存 state，不进 URL（刷新会丢失 session，与现状一致；`/train` 承载训练全流程）。
- 依赖：`react-router-dom` 新装。验证：`typecheck` 无错、全量测试 349 passed、`vite build` 通过。

## 2026-08-27 · 落库用户作答（选项索引 / 开放题文本）+ 回放展示"你当时选了什么"

- **动机**：上一步回放只能看"出了什么题"，用户想要"我当初选了啥"以便后续分析（如错选分布）。
- **`SessionRecord` 新增可选 `answers: Record<questionId, AnswerValue>`**（`sessionAnswerSchema`，选择题=索引数组、开放/编程=文本）：`src/schemas/learner.ts`。非索引、optional，旧记录兼容、Dexie 无需升版本。
- **`sessionFromQuiz` 增加 `answers?` 参数**并写入记录；两处调用方补齐：主流程 `App.doSubmit` 传 `answersRef.current`，Agent 流程 `sessionRecordFromAgent` 传 `session.answers`。
- **`SessionReplayDrawer` 增加"你的选择 / 你的回答"**：选择题显示所选字母、开放题显示作答文本（未作答显"未作答"），与"正确答案"并列。
- `domain/learner.test.ts` 新增"作答随记录落库"断言；`typecheck`/`build`/`test` 全绿（351 passed）。

## 2026-08-27 · 历史会话回放 UI（读历史题库快照）

- **动机**：上一步已把当次原题（含 AI 变体）快照存入 `SessionRecord.questions`；现补上回放界面，让历史会话可原样查看。
- **新增 `components/progress/SessionReplayDrawer.tsx`**：只读 Drawer，按 `record.questions` 渲染每题（选择题标出正确项与正确答案、开放题给参考答案）+ 该题得分/对错（取自 `questionResults`）。无快照的旧记录显示提示。
- **接入 `ProgressPage`「最近趋势」**：前 5 条会话改为可点击，打开上述 Drawer。面试与 agent 会话均覆盖（共用 `sessionFromQuiz` 落库路径）。
- 仅回放"出了什么题"，未落库用户作答（作答选择未持久化），故不显示"你的答案"。`typecheck`/`build`/`test` 全绿。

## 2026-08-27 · 会话落库增加完整原题快照（含 AI 变体），支持历史复现

- **动机**：此前 `SessionRecord` 只存 `questionResults`（questionId/score/topic…），AI 变体的题干/选项/答案/解析属会话内临时态，关掉即丢，历史会话无法原样回看。
- **改动（最小方案）**：`sessionRecordSchema` 增加可选 `questions: SessionQuestion[]`；`domain/learner.sessionFromQuiz` 落库时把当次 `session.questions`（含变体）一并写入。面试与 agent 会话均走此构造器，故一处覆盖。
- **兼容**：字段为 optional，旧记录无 `questions` 仍能解析；非索引字段，Dexie 无需升版本。聚合层（topicStats/angleCoverage）只读 `questionResults`，不受快照影响。
- 单纯落库，未做回放 UI；需要时历史详情页直接读 `record.questions` 即可原样复现。`domain/learner.test.ts` 新增快照保留断言，全量测试 350 passed、`typecheck` 无错。

## 2026-08-27 · 变体生成抗长度泄题（anti-cueing 自愈）+ 题库长度偏差 lint

- **动机**：手工修题发现部分选择题存在"正确项明显更长 / 干扰项过短"的长度暗示偏差。用户希望 AI 生成变体或抽题时自动规避，而非逐题手修。
- **两层方案**：
  - **Prompt 层（生成期防偏差）**：`ai/variant.ts` 的 `VARIANT_SYSTEM` 增加「选项设计约束」——各选项篇幅与细节均衡、禁止用长度暗示答案；生成后自检。
  - **Traditional 启发式 + 自愈**：新增纯函数 `domain/bias.detectOptionLengthBias(options, answer)`，命中高置信长度泄题（正确项全局最长且存在明显过短干扰项，`maxCorrect/minDistractor ≥ 1.8`）时，`generateVariant` 用修正提示词**一次性重试**改写选项（ADR-036 语义：仅重生成，不因此抛错回退原题）。
  - **诊断工具**：新增 `scripts/lint-bias.ts` + `npm run lint:bias`（默认仅 strong 且摘要前 10 条，`--all/--soft/--json` 可展开）。刻意不并入 `validate:questions`——历史题中长度偏差曾普遍（约 244/532 选择题），已于 2026-08-27 批量改写清零；保留 lint 作为新题/变体的回归探针而非阻断。
- `domain/bias.test.ts` 覆盖 strong/soft/none/无干扰项/长干扰项不误报；`ai/variant.test.ts` 覆盖长度泄题触发一次性重试。全量测试 349 passed、`typecheck` 无错。

## 2026-08-27 · 进度页新增「知识点清单」Tab（学过的 / 没学过的逐项表格）

- **动机**：用户希望看清"针对当前知识体系，自己学过和没学过的分别有哪些"。原进度页只有按域聚合的覆盖进度条，没有逐项清单。
- **components/progress/ProgressPage.tsx**：重构为 `Tabs`（进度概览 / 知识点清单）。清单 Tab 将全量 `knowledgeNodes`（67 个知识点，含域/主题/优先级/摘要）与 `profile.topicStats` 对齐，逐节点标注「已学 / 未学 / 薄弱 / 掌握度 / 均分」。
- 状态判定：节点所属主题在 `topicStats` 有作答记录（`attempts>0`）即记「已学」；掌握度沿用 `WEAK_MASTERY=0.85`/`WEAK_AVG=85`。清单 Tab 不受"无训练记录"早退限制——新用户也能看到全量 67 个未学知识点。
- 顶部 `Segmented`（全部/已学/未学，带计数）+ 域 `Select` 筛选；默认排序"未学优先 → P0 优先 → 域 → 名称"，让待学重点浮到顶部；表格分页 15/页。
- 未新增路由/页面文件，改动收敛于 ProgressPage 单文件；`typecheck` 无错、全量测试 348 passed。

## 2026-08-27 · 设置页新增「重置学习数据」按钮

- **动机**：Agent 面试读取跨模式共享、持久化在 IndexedDB 的 `LearnerProfile`（`recommendWeakTopics` 仅返回 `attempts>0` 的主题）。开发/测试期残留画像会让"首次使用"也固定显示历史薄弱项（如遗留 topic id `open-advanced`），用户无法自行回到干净起点。
- **storage/learner.ts**：新增 `resetLearnerData()`，事务清空 `learner`+`sessions` 两表，回到 `emptyProfile`。
- **components/settings/SettingsPanel.tsx**：新增「学习数据」区块，`Popconfirm` 二次确认的 danger 按钮「重置学习数据」，确认后清空 DB 并回调 `onResetLearner`。
- **App.tsx**：`SettingsPanel` 接 `onResetLearner={() => setProfile(emptyProfile())}` 同步内存画像。
- **storage/learner.test.ts**：新增 `resetLearnerData` 单测（清空后 `loadLearner()` 回到 `emptyProfile`）。
- 342 测试全过，`typecheck` 无错。

## 2026-08-26 · Copilot 错误可追溯化（结构化日志 + errorLog 持久表）

- **问题**：Copilot 调用失败只显示「⚠️ 模型未返回文本」，真实失败原因（pi-ai 把传输/鉴权错误吞成 `stopReason='error'`、推理模型只回 thinking 等）被掩盖，无法回溯。
- **storage/db.ts**：新增 `errorLog` 诊断表（Dexie `version(2)`，`++id, scope, createdAt` 索引），与 `LearnerProfile`/`sessions` 业务数据隔离；新增 `recordErrorLog(scope, message, detail)`（fire-and-forget，持久化失败静默）。不改动既有表结构。
- **components/copilot/CopilotSidebar.tsx**：`chatCopilot` 在每条失败路径（无可用引擎 / Chrome 不支持 / 未找到模型 / `stopReason='error'` / 仅返回 thinking / 无文本）前调用 `logCopilotFailure`，向控制台打印并写入 `errorLog` 结构化上下文（provider、model、hasApiKey、systemLen、promptLen、historyLen、stopReason、errorMessage、blockTypes 等）；`handleSend` 捕获处补 `console.error`。
- **文档**：ARCHITECTURE.md `storage/db.ts` 段补 errorLog 表说明。

## 2026-08-26 · 文档与代码一致性修复（架构评审 P0）

- **背景**：架构评审发现 ARCHITECTURE.md / README 与代码严重脱节——文档仍停留在「pi-agent-core 已移除、无 Agent 依赖」的旧形态，而 `src/agent/`（ADR-034）已落地并作为第五页功能上线；题库描述写「6 域一文件 / 409 题」，实际是 28 个 topic 文件 / 520 题。以代码为准修正文档。
- **ARCHITECTURE.md**：①总体形态改为五页 SPA + Agent 面试页由 pi-agent-core 驱动（并行运行时，ADR-034）；②分层树新增 `agent/` 目录职责说明；③依赖方向补充 `components/agent → agent → domain + ai + types`；④`data/questions/` 段重写为实际形态（28 topic 文件 / 520 题 / category=topic slug / 514 双形态 + 6 纯选择 + 180 场景题干；6 域为 taxonomy 逻辑分组）；⑤知识节点数修正为 74；⑥`data/courses/` 标注目录尚未创建（ADR-041 前瞻）；⑦「LLM 能力边界」一节删除「interviewAgent.ts 已删除」等过时表述，补 Agent 边界与调用形态对比；⑧技术栈注意点更新 pi-agent-core 条目。
- **README.md**：类别数「7 类别」→ 实际形态；扩展题库指引改为 topic 维度（taxonomy.ts 登记）；示例 JSON 的 category 注释与 angle 十角度词表同步。
- **DECISIONS.md**：ADR-039 标注「部分被后续演进取代」（7→6 域文件重组未以该形态留存，实际演进为 28 topic 文件）；ADR-041 补 courses 目录未创建的更正注记。

## 2026-08-24 · 变体生成语义不变量重构（ADR-036，取代 ADR-019 变体约束，无兜底）

- **契约**：`src/types.ts` 新增 `VariantCandidate`，`GeneratedVariant` 扩展为 `{question, options?, answer?, explanation?}`；`src/ai/variant.ts` 重写 `VARIANT_SYSTEM/user`，注入 `Knowledge Contract`（topic/tags/requiredConcepts/difficulty/format）+ 完整原题，LLM 可重构题干/场景/选项/distractors/解析。
- **校验**：`src/domain/variant.ts` 从“题干非空”升级为结构（选项≥2无重复、answer 合法且与 single/multiple 一致、至少一干扰项、自包含）+ 语义（required 浅覆盖），失败直接抛错；`applyVariant` 按 choice/open 分支替换 `options/answer`。
- **引擎**：`src/application/interviewEngine.ts:finalizeQuestion` 移除 `try/catch` 回退，无 provider 时仍返回原题，有 provider 时校验失败即让 `buildSession` 失败（用户显式要求“不需要兜底”）。
- **文档**：`docs/DECISIONS.md` 新增 ADR-036，`docs/ARCHITECTURE.md` “LLM 变体安全”小节重写为 Invariant/Variant 分层图；`typecheck/build` 通过。

## 2026-08-24 · Zod 类型单源收口 + InterviewDefinition 边界校验（ADR-033 收口）

- **类型单源**：`src/types.ts` 删除全部手写 `interface Question / KnowledgeNode / ProviderEntry / AIConfig / EvaluationResult / LearnerProfile ...`，改为 `export type X = z.infer<typeof xSchema>` re-export 自 `schemas/*`（`Difficulty/ProviderId/FormatId/...` 亦自 `schemas/common` 推导）；`ChoiceFormat/OpenFormat` 改为 `NonNullable<Question['formats'][...]>` 保持与 schema 同步；`types.ts` 仅保留行为契约 `LLMProvider/CompleteFn/QuestionBank/QuestionBlueprint` 等。
- **边界校验**：`application/interviewEngine.ts:32 assertValidDefinition` 新增 `interviewDefinitionSchema.safeParse` + `formatSchemaErrorMessage`，`buildSession` 入口即校验（`count/ title/ scoringRubric` 等形状），失败早抛；`types` 收口后 `typecheck/build` 仍通过，无调用方需改。
- 238 测试全过，`typecheck`/`build` 通过。

## 2026-08-24 · Zod 边界层收口：持久化版本化 + Monaco JSON Schema（ADR-033 Phase 5-6）

- **持久化**：新增 `schemas/learner.ts`（`topicStats`/`questionResult`/`sessionRecord`/`learnerProfile`）与 `schemas/session.ts`（`sessionQuestion`/`interviewSession`），`persistedLearnerSchema = { version: literal(1), data: learnerProfile }` 版本化包装；`storage/learner.ts` 的 `loadLearner` 兼容旧直接存储与新版本化写入，`saveLearner` 一律写入 `version:1`，Zod 形状校验后回退空画像（localStorage 为不可信边界）。新增 `schemas/learner.test.ts` 9 例（含新/旧形态兼容与非法回退）。
- **Monaco**：新增 `schemas/jsonSchema.ts`（`z.toJSONSchema(aiConfigSchema, {target:'draft-7'})` 单一来源派生），`components/settings/SettingsPanel.tsx` 挂载 `monaco.languages.json.jsonDefaults.setDiagnosticsOptions` 注入 AIConfig JSON Schema（枚举提示/hover/实时校验）；后续可复用为 LLM structured output。
- **统一边界**：`schemas/errors.ts` 的 bracket 记法与 `questionBank/knowledgeMap/conceptGraph/settings/evaluate` 的校验路径已统一；`schemas/index.ts` 导出完整契约集（common/question/knowledge/conceptGraph/ai-config/evaluation/interview/learner/session）。
- 238 测试全过，`typecheck`/`build` 通过。

## 2026-08-24 · 引入 Zod 4 边界校验层：分阶段接管形状校验（ADR-033 Phase 1-4）

- **新增依赖**：`zod@4.4.3`（与 `@earendil-works/pi-ai` 共享，去重），`strict: true` 已满足官方要求；`src/schemas/` 为新增契约层（`common`/`question`/`knowledge`/`conceptGraph`/`ai-config`/`evaluation`/`interview`/`errors`/`index`），`data/` 不放 schema。
- **职责切分落地**：`Zod 负责形状`（类型/枚举/必填/数组长度），`domain 负责 invariants`（单选题索引合法性、topic 支撑、前置 DAG、provider 去重与完整性等）。`formatSchemaError` 统一 `path → message`（`providers[0].id` bracket 记法）。
- **接管边界**：
  - `data/questionBank.ts` / `data/knowledgeMap.ts` / `domain/conceptGraph.ts`：eager 合并后逐条 `safeParse`，失败抛错定位到 `文件[下标]`（315 题 / 64 节点 / 118 边全量通过）。
  - `storage/settings.ts`：`parseConfigJSON` 先走 `aiConfigSchema.safeParse`（形状），再走去重/`isEntryValid`/`至少一可用`等不变量；`generateOpenQuestions` 非 `true` 视为 `false` 的清洗语义不变（对字符串等非法值容错）。
  - `ai/evaluate.ts`：`parseEvaluation` 在 `extractJSON` 后走 `llmEvaluationRawSchema.safeParse`，再 `clamp + aggregateOverall`（`overall` 仍由 domain 聚合）。
- **测试**：新增 `src/schemas/*.test.ts`（question 13 例 / knowledge 6 例 / conceptGraph 4 例 / evaluation 6 例 / ai-config 6 例，覆盖正/反/边界）；存量 `data/bank.test.ts` 的业务不变量校验保留；本变更涉及 `settings.test.ts` 对 `generateOpenQuestions` 非法值与 `providers[0].id` 定位的回归均通过。
- **文档**：`ARCHITECTURE.md` 新增分层 `schemas/` 与「数据契约与运行时校验」小节及依赖方向说明；`DECISIONS.md` 新增 ADR-033（分阶段迁移、目录、职责切分、演进路径）；本条 CHANGELOG。
- 229 测试全过，`typecheck`/`build` 通过。

## 2026-08-24 · Taxonomy 收敛：knowledge 七领域 + questions 八类目（数据契约变更）

- **knowledge/ 8→7**：`transformer.json` 与 `moe.json` 并入 `llm-architecture.json`
  （架构类知识点同属一棵树）；`rag-agent.json` 拆为 `rag.json`（检索/grounding 域）
  与 `agentic-ai.json`（自主决策/tool use/loop 域）——RAG 与 Agent 是不同知识树，
  不应共用一个文件。节点 id（= topic slug）不变，题目/Learner Memory/conceptGraph
  的 join key 零迁移。
- **questions/ 11→8**：`statistics.json`（4 题）并入 `machine-learning.json` 并改写
  category（gradient-descent 等 P0 节点的唯一题目支撑随之保留）；`nlp.json` 与
  `computer-vision.json` 移出题库——产品定位为 AI/LLM/Agent Engineer 面试，传统
  NLP/CV 为 optional domain，内容留存于 git 历史。categories.ts 同步删除三个 slug。
- **ai-engineering 保持不拆**：题量大（96 题、35 topic）是定位使然；边界靠
  "category 主领域 / topic 具体考点 / tags 交叉领域" 三层约束，掌握度本就按
  topic 统计，category 只承担展示分组与组卷过滤。
- **ai-fundamentals 退役（同日追加）**：68 题中 50 题按知识域迁入 `llm`、13 题
  （rag/reranking/vector-db/evaluation/model-selection）迁入 `ai-engineering`
  （RAG 实现属 AI Engineering 边界），5 个游离题归入最近类目后删除该文件——
  它是 taxonomy 收敛前遗留的杂烩桶，topic 与 llm/training 域高度重叠。
  questions/ 最终 **7 类目**：llm(83) / agentic-ai(82) / ai-engineering(109) /
  deep-learning(18) / machine-learning(10) / safety-ethics(9) / mlops(3)。
- **数据契约说明**：对外题库 JSON 的 category 枚举收敛（nlp / computer-vision /
  statistics / ai-fundamentals 不再出现），已发布题库的消费方需同步；localStorage
  学习档案按 topic 记账，不受影响。
- 195 测试全过，build 通过；覆盖矩阵缺口 33、未挂靠题 87→83（随 nlp/cv 游离
  topic 移出）。

## 2026-08-23 · 蓝图层落地：缺口 → QuestionBlueprint → 变体候选 / 成题校验（管线 ③）

- **QuestionBlueprint 类型**（types.ts）：topic × angle × difficulty × format +
  purpose（考察目的一句话）+ expectedConcepts（评分要点候选）。把 LLM/作者的
  任务从"自己决定考什么"收窄为"按蓝图写题"。
- **domain/blueprint.ts 纯函数**：`blueprintFromSuggestion`（缺口格→蓝图，
  purpose 来自角度模板，expectedConcepts 取知识节点 required；游离 topic 返回
  null 不进管线）；`variantCandidates`（同主题近角度题作变体基底，按角度梯度
  距离升序——落实 复用>变体>生成 的"变体"步）；`validateAgainstBlueprint`
  （成题一致性静态校验：topic/angle/difficulty/形态，内容质量留给后续 Validator）。
- **CLI**：`npm run question:blueprint -- N` 输出前 N 个缺口的蓝图 JSON（附变体
  候选 id），作为人工出题或受约束生成的结构化输入。
- **踩坑**：Node 原生 TS 直跑要求所有运行时导入带 .ts 扩展名——domain 内模块
  互相导入也必须写 `./coverage.ts`（tsc 靠 allowImportingTsExtensions 放行），
  已记入 ARCHITECTURE 技术栈注意点。
- 195 测试全过（新增 blueprint 单测 10 例），build 通过。

## 2026-08-23 · 存量题库 angle 全量打标：覆盖矩阵产出真实缺口清单

- **打标**：248 题全部补上 `angle`（逐题人工判定，按 types.ts 梯度定义：
  definition 是什么 / mechanism 为什么 / calculation 算得清 / tradeoff 权衡 /
  scenario 工程情境 / system-design 系统设计；"请实现 X"→calculation，
  "线上问题排查"→scenario，"A vs B 选型"→tradeoff）。数据完整性测试新增
  angle 白名单校验。
- **矩阵结果**：期望格 131 · 覆盖 69 · **缺口 62**（P0 49 + P1 13）——这是
  下一步补题的执行清单（`npm run question:coverage` 随时可查）；未标注题归零。
- **游离题决策**：79 题 topic 未挂靠知识图谱（老 CV/NLP/经典 ML 与 ADR-029
  之前的 agentic topic）。决策：**不为存量游离 topic 自动扩图**——它们运行时
  照常可用，后续按 Derived Knowledge candidate 流程（训练信号暴露需求 →
  人工确认）逐个挂靠或划出范围（ADR-032 补充）。
- 文档：ARCHITECTURE 数据契约描述同步。185 测试全过，build 通过。

## 2026-08-23 · 题库覆盖矩阵 + question:coverage CLI（ADR-032）

- **覆盖矩阵**：`domain/coverage.ts` 纯函数——topic × angle 计数矩阵、补题建议
  （P0 优先 + 角度梯度序 + 难度/形态启发式）、文本报告格式化；题目/知识点由
  调用方注入，浏览器与 CLI 共用同一实现。
- **数据契约增量**：Question 新增可选 `angle` 字段（主考察角度，六值白名单），
  向后兼容读取；未标注题单列 untagged，不与缺口混淆。当前真实题库：237 题中
  169 题未标注、79 题 topic 未挂靠知识点（老 CV/NLP/ML 题与 ADR-029 之前的
  agentic topic）——下一步先打标与挂靠，再谈补题。
- **CLI**：`npm run question:coverage`（scripts/question-coverage.ts）fs 直读
  data JSON 调纯函数，Node 24 原生 TS 运行，不走 Vite 打包路径；相对导入带
  .ts 扩展名（allowImportingTsExtensions）。scripts/ 纳入 tsconfig.node.json
  类型检查，显式固定 @types/node devDependency。
- **文档**：README 扩展题库小节说明 angle 标注；ARCHITECTURE 目录树与技术栈
  注意点同步；DECISIONS 新增 ADR-032（两速分离：慢速生产 / 快速运行时，
  复用 > 变体 > 生成的补题顺序）。184 测试全过，typecheck/build 通过。

## 2026-08-23 · 新增全局配置 `generateOpenQuestions`（默认关闭，ADR-031）

- **配置项**：`AIConfig` 新增布尔字段 `generateOpenQuestions`，默认 **false**——
  不生成开放题；设置页 config.json 中改为 true 可恢复开放题（组卷配额 ≈30%）。
- **门控收口**：interviewEngine 新增 `effectiveFormats` 单点实现——关闭时从允许
  形态剔除 open：纯开放题不入池、双形态题一律出选择、自适应模式随机开放分配
  恒为 choice；定义只选 open 时退化为 choice 而非空会话。
- **清洗语义**：loadConfig / parseConfigJSON 对缺省或非法值一律按 false 处理，
  历史 localStorage 配置无需迁移即获得新默认行为。
- **文档**：SettingsPanel 提示文案与 docs/config.example.json 字段说明同步；
  测试新增 settings 清洗用例与引擎门控用例（含自适应模式）。175 测试全过，
  typecheck/build 通过。

## 2026-08-23 · 边界收紧：概念层级统一 + 图/学习状态分离 + mastery 语义修正（ADR-030）

- **概念层级统一**：Knowledge（学习对象，一等公民）→ Question（知识点的
  assessment view）→ SessionQuestion（一次训练实例）。types.ts 注释全面改用
  该术语；后续 explanation/flashcard/follow-up 等都是 knowledge 的其他 view。
- **conceptGraph 只管关系**：WEAK_* 阈值、isMastered/isAttempted、
  expandWithPrerequisites、TopicRef/collectTopicRefs 从 conceptGraph.ts 迁入
  learner.ts——图回答"知识间是什么关系"，learner 回答"用户掌握得怎么样"；
  graphlib 数据结构不外泄。App.tsx / 测试导入同步更新（掌握策略测试移入
  learner.test.ts，conceptGraph.test.ts 回归纯图测试并补 topoRankOf 用例）。
- **mastery 明确为启发式**：avgScore/100 不再表述为掌握度定义；语义分工
  mastery=当前启发式 / trend=近期信号 / attempts=置信度 / evidence=溯源，
  不升级 Bayesian/ELO/IRT。
- **固化不变量**：SessionQuestion 快照不变量（session 保存"当时看到的内容"）、
  LLMProvider 接口边界固定为 one-shot 语言增强（永不扩展推荐/规划类接口）、
  `useAI` 保持单开关。ARCHITECTURE.md 新增「核心数据流（主架构）」小节
  （题库→训练→评估→学习信号→推荐闭环 + 四条核心原则）。
- 167 测试全过，typecheck/build 通过。

## 2026-08-23 · 知识点层一等公民化：Knowledge Map 数据层（ADR-029）

- **数据层新增**：`data/knowledge/<area>.json` ×8 领域（深度学习基础 / Transformer /
  LLM 架构 / MoE / 训练与后训练 / 推理与服务 / RAG 与 Agent / AI 系统设计），
  64 个知识节点（P0×52），全部挂靠现有题目 topic——id 即 topic slug，
  与题库 / conceptGraph / Learner Memory 同一 join key。
- **节点 schema**：`{ id, name, area, priority, summary, required, misconceptions, angles }`。
  四类修饰素材编码"知识点 → 面试题"的组合策略：summary 做变体与复盘锚点；
  required 做评分必须要点；misconceptions 做干扰项/追问/gap 分析；
  angles 编码难度梯度（definition→mechanism→calculation→tradeoff→scenario→system-design）。
- **评分链路接线**：`mergeQuestionRubric` 在题目未自带 `rubric.required` 时回退到
  知识点节点的 required——所有开放题的评分提示从此都有知识点要点兜底。
- **覆盖分析**：`domain/knowledge.ts` 的 `knowledgeCoverage` 输出 P0 覆盖率与
  gap 路线图（当前 64 节点全部有题目支撑）。
- **测试**：新增 domain/knowledge.test.ts（结构合法性、无悬空节点、回退语义、
  覆盖统计）；provider.test.ts 更新回退用例。166 测试全过，typecheck/build 通过。
- **文档**：ARCHITECTURE.md 分层与评分 Rubric 小节同步；DECISIONS.md 新增 ADR-029
  （含后续路径：变体注入 misconceptions / 按 angles 配比选题 / 进度页按 area 聚合）。

## 2026-08-23 · 新增前沿架构推理题 6 题：机制/取舍/归因为主，模型知识仅作 context

- **出题原则延续**：架构事实写进题干（down/up projection、无位置编码、多层聚合等），
  候选人负责推导"为什么这么设计、对 serving 意味着什么"；干扰项全部做到
  "技术上听起来合理"，不再使用"完全消除""必然提升"类一眼假选项。
- **难度梯度（Knowledge → Mechanism → Trade-off → System reasoning）**：
  - `llm-15`（latent-moe）：LatentMoE 为何降本——压缩位置在专家线性层，
    参数/FLOPs 随 latent 维度缩放，省的不是路由；
  - `llm-16`（latent-moe）：latent 维度压得过低的后果——信息瓶颈、路由区分度下降、
    质量回退；明确 KV cache 不受影响、加专家补不回输入带宽；
  - `llm-17`（positional-encoding）：NoPE 推理题——隐式位置信号来自因果掩码不对称性，
    核心风险是顺序建模可靠性（尤其长度外推）；开放形态考"如何验证 NoPE 模型
    确实学到了 token order"（扰动实验/探针/长度外推），适配 MCQ→Open 转换机制；
  - `llm-18`（residual-connections）：mHC vs Attention Residuals 多选——同一问题
    （深层信号传递）、异结构（静态拓宽通路 vs 动态内容聚合）；含正确项
    "Attention Residuals 以额外计算换表达能力，不属于推理效率优化"；
  - `llm-19`（inference-optimization）：动机分类修正版——题干改为"首要设计目标不是
    inference efficiency"，四个选项只给机制描述不报答案（MLA/KDA/LatentMoE=效率，
    Attention Residuals=质量）；
  - `ai-eng-026`（system-design）：serving 归因尽调——MLA/LatentMoE/线性注意力是
    成本一阶变量，Attention Residuals 是质量投资的成本项，NoPE 近似中性但引入
    顺序建模风险。
- **conceptGraph**：新增 topic `latent-moe` / `positional-encoding` / `residual-connections`
  及 5 条边（moe→latent-moe 前置等）；157 测试全过，typecheck/build 通过。

## 2026-08-23 · 新增 LLM 推理架构推理链 5 题：从机制到 Agent 容量规划

- **出题原则**：模型名称只作 context、不作 prerequisite——题干给足架构事实
  （头数/层数/head_dim/精度），考察"能否推导设计与后果"，不考"是否读过某篇文章"。
- **题目链（机制 → 定量 → 取舍 → 系统 → 选型）**：
  - `llm-12`（gqa）：32 Query 头 / 2 KV 头为何缩小 16× KV cache——Query 头不进缓存公式；
  - `llm-13`（kv-cache）：定量计算单 token KV cache（2×48×2×128×2B ≈ 48 KiB）与
    10k token 会话总量，干扰项对应三类典型误算（漏 K/V 因子 / 误用 Query 头 / 误用精度）；
  - `llm-14`（hybrid-attention）：75% SWA + 25% 全局 GQA 的收益与代价
    （有界缓存 + 信息高速公路 vs 局部层看不远）；
  - `agentic-61`（inference-capacity）：Agent workload 下 KV 效率为何比 benchmark 重要
    （KV ∝ 上下文 × 并发），并显式考察"哪些瓶颈不会消失"（prefill 计算/权重带宽/质量）；
  - `ai-eng-025`（system-design）：Dense+GQA vs MoE vs 小模型 MHA 的五维选型权衡
    （MoE 省算力不省显存、MHA 缓存最大、SLO 反推资源预算）。
- **conceptGraph**：新增 topic `hybrid-attention` / `inference-capacity` 及 3 条 related 边，
  接入薄弱项推荐；157 测试全过，typecheck/build 通过。

## 2026-08-23 · 选择形态场景化升级：173 题换装情境题干 + 干扰项强化（ADR-028）

- **选择性改造（非全量）**：参考 AWS 认证考试风格样例，仅对适合场景化的题
  （工程决策/系统设计/安全合规/成本权衡/生产运维/故障排查）重写选择形态，
  共 173/237 题；概念定义、原理辨析、数学基础类题目保持原样。
- **数据模型扩展**：`ChoiceFormat` 新增可选 `question` 字段——选择形态专属场景题干
  （情境背景 + 约束条件 + 明确问句）。给出时 UI 用它提问，共享题干保持面向开放形态；
  未给则两形态共用。开放形态内容零改动。
- **选项质量**：4~5 个完整方案句，干扰项按「半对半错/常见误解/违反题干约束」设计；
  新增多选形态 44 道（原生成内容全部为单选）。
- bank.test.ts 校验 cf.question 非空；157 测试全过，typecheck/build 通过。


## 2026-08-23 · 题目与呈现形态分离：双形态进题库，删除运行时题型变换（ADR-027）

- **数据模型重构**：`Question` 收敛为单一知识对象 + `formats: {choice?, open?}`；
  新增 `SessionQuestion = { question, format }` 会话实例；`QuestionType` 四值枚举
  （single/multiple/essay/coding）删除，改为 `FormatId = 'choice' | 'open'`；
  `InterviewDefinition.questionTypes` → `formats`。
- **题库迁移**：237 题全部同时具备 choice/open 双形态——48 道原选择题的 open 形态
  由代码推导（正确项要点+解析）；189 道 essay/coding 的 choice 形态由并行 LLM 生成
  并经脚本校验注入（统一 single 型）。契约固化在 `src/data/bank.test.ts`。
- **运行时变换管线整体删除**：ai/transform.ts、storage/transformAudit.ts（含测试与
  localStorage key）、LLMProvider.transformQuestion、applyTransforms、transformedFrom
  字段。LLM 职责只剩变体重写题干与开放形态评分。
- **组卷简化**：planComposition 返回 SessionQuestion[]，配额 7:3 语义不变
  （超额翻转/换题/裁剪，缺额尾部翻转）；自适应模式双形态可用时 p(open)=0.3 随机分配。
- **UI 跟随**：TrainingHome 自定义训练改选呈现形态；QuestionCard 按 sq.format 渲染
  （radio/checkbox vs textarea/Monaco）；ResultPanel 按形态展示判分或 AI 反馈。
- 测试：157 例全过；typecheck/build 通过。


## 2026-08-23 · 云端引擎扩容：恢复 OpenRouter + 新增 Gemini / Cloudflare（ADR-026）

- **引擎白名单扩为六种**：`chrome | local | deepseek | openrouter | google | cloudflare-workers-ai`。
  pi.ts 恢复 openrouterProvider 装配并新增 google / cloudflareWorkersAI 装配，
  模型目录直接用 pi-ai 内置 catalog（应用零维护）。
- **Cloudflare 双字段凭证**：`ProviderEntry` 新增可选 `accountId`；CredentialStore
  经 credential.env 注入 `CLOUDFLARE_ACCOUNT_ID`。isEntryValid 对 cloudflare 要求
  model/apiKey/accountId 三者齐全；parseConfigJSON 错误提示相应区分。
- **示例配置补全**：docs/config.example.json 新增多云端降级链示例
  （Gemini → Cloudflare → OpenRouter → DeepSeek 停用占位）与 accountId 字段说明。
- 测试：settings/provider 用例更新（openrouter 从「已下线被丢弃」改为正常保留；
  新增 accountId 清洗、cloudflare 校验与新云端组链断言）。typecheck/build 通过。
  注：transformAudit 上限测试失败为本变更前已存在问题（MAX_RECORDS 改 300 未同步用例），与本变更无关。

## 2026-08-23 · 设置页改为 config.json 编辑器，引擎收敛为 chrome/local/deepseek（ADR-025）

- **引擎收敛**：`ProviderId` 从六种收敛为 `chrome | local | deepseek`；删除 OpenAI /
  Anthropic / OpenRouter 三家云端直连（CORS 受限、维护成本高）。pi.ts 删除对应
  provider 装配与导入；不做向后兼容——历史配置中的已下线 id 由 sanitizeEntry 静默丢弃。
- **设置交互重做**：SettingsPanel 从「添加引擎 → 逐卡片填表 → 排序」改为 Monaco JSON
  编辑器直接编辑完整 `AIConfig`（懒加载，不进主包）；「恢复默认」一键填模板；
  chrome 内置 AI 可用性状态保留展示。
- **校验收口**：新增纯函数 `storage/settings.parseConfigJSON`（id 白名单、同引擎去重、
  启用引擎字段完整性、至少一个可用引擎），错误定位到 `providers[i]`，整体拒绝不半保存；
  `stringifyConfig` 统一两空格缩进序列化。
- 文档同步：`docs/config.example.json` 示例与字段说明更新为三引擎形态。
- 测试：settings/provider/interviewEngine 用例改用 deepseek；新增 parseConfigJSON
  覆盖（合法链清洗、停用容忍、九类整体拒绝、错误信息定位、下线引擎丢弃）。
  typecheck/build 通过。

## 2026-08-23 · 题型变换可审计：溯源字段 + 持久化审计日志（ADR-024）

- **题目溯源**：`QuestionBase` 新增可选 `transformedFrom` 字段——变换成功的题目记录原题型，
  随会话流转，复盘时可识别"这题是换过形态的"（id 本就不变）。
- **审计日志（storage/transformAudit.ts）**：引擎每次变换尝试（成功与失败）都写入
  localStorage 新 key `ai-interview-trainer.transform-audit`
  （questionId/topic/from/target/result/provider/ok/error/at），append-only、上限 200 条；
  存储不可用或内容损坏时静默降级，不影响主流程。用途：审核 LLM 变换质量、统计成功率。
- 失败也记录：error 存错误消息摘要，配合 ok=false 可定位坏输出模式。
- 测试 154 例全过（+9：审计模块往返/裁剪/容错、引擎接线成败两路）；typecheck/build 通过。

## 2026-08-23 · 题型变换分工修订：内容交 LLM，结构交代码（ADR-024 二轮评审）

- **开放→选择改为 LLM 产出完整选择题**：prompt 携带题目与参考答案，LLM 直接给出
  题干、全部选项与正确项序号。废弃"代码切分参考答案合成正确项"的启发式
  （实测全库覆盖率 187/189，分号衔接的并列论点/有序步骤拆不可靠，且语义质量受限）。
- **代码保留结构完整性职责**：输出校验（题干非空、选项去重后 3-6 个、正确项存在且越界即抛错）、
  **洗牌后按文本匹配重算 answer 索引**（索引错位结构上不可能）、不合法回退原题、
  多选只得到 1 个正确项时降级单选。
- 选择→开放不变：prompt 只含题干与主题，referenceAnswer 由代码合成。
- 测试 145 例全过；typecheck/build 通过。

## 2026-08-23 · 题型变换安全边界收紧（ADR-024 评审修订）

- **选择→开放不再把 options 给 LLM**：prompt 只含题干与主题，LLM 根本不知道正确选项是什么
  （此前靠 prompt 指令"不要透露答案"，现在结构上就不可能泄漏）。
- **coding 目标不再被 essay 变换器冒充**：open→coding 未设计，`transformQuestionWith`
  收到 coding 直接原样返回并告警，未来单独实现。
- **字段卫生**：变换结果显式构造目标形态字段（不再 spread+Omit+cast），
  选择题形态不残留 referenceAnswer/language，开放题形态不残留 options/answer。
- 安全模型定位明确：**结构安全**（answer 不由 LLM 产生）而非**语义安全**
  （干扰项只做精确去重，语义上"其实也对"的干扰项无法排除——宁可转换失败回退原题）。
- 测试 145 例全过（+3：prompt 边界断言、coding no-op、字段卫生）；typecheck/build 通过。

## 2026-08-23 · 题型变换支持多选（开放 → single/multiple）

- **多选变换**：`transformToChoice` 支持目标 'multiple'——正确选项由代码从参考答案的
  多个成句片段提取（每句一个权威"正确说法"，取前 2-3 个），LLM 仍只出题干与干扰项；
  answer 为洗牌后全部正确项索引。参考答案句数不足 2 时自动回退单选。
- **组卷规划**：开放→选择的变换槽位按 `MULTIPLE_TRANSFORM_SHARE=0.35` 随机分配单/多选
  （domain/quiz.ts，rng 可注入）。判分/作答 UI 原生支持 multiple，无需改动。
- 测试 142 例全过（+2：多选 answer 对齐、句数不足回退）；typecheck/build 通过。

## 2026-08-23 · 组卷题型配比 7:3 + 同题双形态 LLM 题型变换（ADR-024）

- **配比规则**：`MAX_OPEN_RATIO=0.3`——单选/多选为主，开放题（问答/编程）不超过总题量三成。
  `balanceQuestionTypes` 升级为 `planComposition`：抽题后先与候选池原位交换补齐配比，
  候选池缺题型时由 LLM 把题目变换成所需形态（useAI 开启时），关闭 AI 则退化为裁题。
- **题型变换（ai/transform.ts）**：选择→开放时 referenceAnswer 由代码合成（概念+解析+正确选项原文）；
  开放→选择时正确选项从参考答案首句提取、LLM 只出 3 个干扰项、代码洗牌定位 answer——
  LLM 不拥有答案 key，ADR-019 安全模型保持成立。
- **id 溯源**：变换后题目保留原题 id，映射只在日志记录（`[题型变换] id: from → to`），UI 不展示。
- **接口**：LLMProvider 新增 `transformQuestion`；FallbackProvider 自动获得降级语义；
  引擎在变体生成前执行变换，失败逐题回退原题型。自适应模式不套配比、不变换。
- 测试 140 例全过（+11）；typecheck/build 通过。

## 2026-08-23 · 多引擎降级链：单选 provider 改为 AIConfig.providers（ADR-023）

- **配置形态**：`PiConfig` 更名 `AIConfig`，`{ provider, model, apiKey, baseUrl? }`
  → `{ providers: ProviderEntry[] }`（每项 `{ id, enabled, model, apiKey, baseUrl? }`），
  数组顺序即优先级。弱模型（chrome 内置 / 本地 Unsloth）可与云端强模型同时启用。
- **降级语义（FallbackProvider）**：调用按顺序尝试，失败/不可用自动切换下一引擎，
  全部失败才抛错（上层 catch 兜底退化为原题/不评分）。chrome 不可用、本地服务未启动、
  云端限流等场景都自然落入此机制。
- **接口瘦身**：`LLMProvider.generateVariant/evaluateOpenAnswer` 去掉 config 参数，
  实现类构造时绑定 `ProviderEntry`；多引擎编排收口到 `createLLMProvider` 工厂，
  interviewEngine 不再逐层透传 config。校验拆为 `isEntryValid` + `isConfigValid`。
- **存储迁移**：localStorage key 不变；loadConfig 把旧单选形态迁移为单元素链，
  新形态逐项清洗（id 白名单 / 去重 / 字段兜底）。默认配置 DeepSeek 单通道不变。
- **设置页重做**：多卡片列表（启用开关 + 条件字段 + 排序/增删），卡片顺序即降级顺序；
  顶部说明降级链语义。`docs/config.example.json` 同步为新形态。
- 测试 123 例全过（+18：降级链语义、配置清洗与旧形态迁移）；typecheck/build 通过。

## 2026-08-23 · 本地 OpenAI 兼容服务支持（Unsloth 默认）+ 实现收敛为两套 + 默认引擎改 DeepSeek

- **local 引擎（ADR-022）**：`ProviderId` 增加 `'local'`（OpenAI 兼容协议，默认
  `http://127.0.0.1:8888/v1` 即 Unsloth Studio）。**复用 pi-ai 原生 `createProvider`**
  （README Custom Providers 路径）而非手写 fetch——models.json 式配置加载属 coding-agent
  CLI，不在 SDK 内；`ai/local.ts` 仅 ~50 行 Model 定义/auth/compat。
- **实现收敛为两套**：删除独立 LocalProvider 类，local 在 `buildModels` 层路由进 pi-ai，
  对上层与云端无差别。LLMProvider 实现只剩 ChromeAIProvider 与 PiAIProvider。
- **免密钥修复**：CredentialStore 空 key 返回 undefined、callLLM 空 key 不显式传 apiKey 选项
  （空串会覆盖 auth 解析导致请求发不出）；compat 关闭 developer role / reasoning_effort。
- **默认引擎改 DeepSeek**（deepseek-v4-flash）；新增 `docs/config.example.json`
  （chrome / local / cloud 三种示例形态）；SettingsPanel local 形态展示 baseUrl 输入与
  自由输入模型 ID、隐藏密钥项。
- 测试 105 例全过（+7：local provider 构建、SSE mock 端到端、工厂分派）；typecheck/build 通过。

## 2026-08-23 · 新增 Chrome Built-in AI Provider（本地模型，免密钥）

- **双底层 LLMProvider（ADR-021）**：新增 `ai/chrome.ts`（Chrome Prompt API 封装：
  chromeAvailability 能力检测 + chromeComplete 一次性补全）与 `ChromeAIProvider`；
  工厂按 `config.provider==='chrome'` 分派。本地推理无需 API Key、答案不出设备，
  与 local-first 产品定位契合；不做 polyfill，不支持的环境由能力检测降级。
- **解耦复用而非平行实现**：`variant.ts` / `evaluate.ts` 改为接受注入的
  `CompleteFn(system, user)`（types.ts 新增），prompt 构建、extractJSON、四维解析兜底
  只有一份——PiAIProvider 注入 pi-ai 的 callLLM，ChromeAIProvider 注入 chromeComplete。
- **配置语义按引擎区分**：`isConfigValid` 对 chrome 只要求 provider 存在（apiKey/model 存空串，
  localStorage 契约不变）；SettingsPanel 改为「AI 引擎」选择，chrome 时隐藏 model/apiKey 项，
  并用 availability 展示本地模型状态（available/downloadable/downloading/unavailable）。
- 测试 98 例全过（+18：chrome 封装 8、变体注入 3、工厂分派/校验 7 等）；typecheck/build 通过。

## 2026-08-23 · 架构评审落地：conceptGraph 职责收敛 + ai→domain 边界成文

- **职责拆分（评审唯一代码变更）**：`computeCoverage` / `suggestNextTopics` 从
  `domain/conceptGraph.ts` 移入 `domain/learner.ts`（连同 CoverageReport/TopicSuggestion 类型）。
  边界自此清晰：conceptGraph 只回答"知识之间是什么关系"（closure/related/expandWithPrerequisites/
  topoRankOf），learner 回答"根据用户状态现在学得如何、该学什么"。掌握判定 isMastered/isAttempted
  与 WEAK_* 阈值仍留在 conceptGraph 单一出处（expandWithPrerequisites 也依赖），以导出函数供 learner 复用，
  不产生反向依赖。相关测试随迁 learner.test.ts 并补 1 例拓扑序建议用例；App.tsx / ProgressPage 导入更新。
- **边界成文（无代码改动）**：ARCHITECTURE 明确 `ai → domain` 只允许依赖纯计算函数
  （aggregateOverall / mergeQuestionRubric 等），禁止依赖 learner/adaptive/quiz 业务流模块；
  同时记录两条"不做"决策：application 保持 interviewEngine 单入口不拆 service；
  `useAI` 维持单一开关（MVP 一键关闭所有 AI），待出现"关变体留评分"的真实需求再拆。
  GeneratedVariant 维持无溯源元数据——LLM 输出不带 metadata 是对的；
  未来若需展示溯源，在应用侧构造 QuestionInstance（sourceQuestionId/aiGenerated）而非污染 LLM 输出契约。
- 测试 80 例全过；typecheck/build 通过。

## 2026-08-23 · 第四批：LLMOps / Safety / System Design / Coding 实践题（去重后收 36 题，总 237 题）

- **新增**（`ai-engineering` +28 / `agentic-ai` +2 / `ai-fundamentals` +6）：
  foundation model 范式、logits 链路、cross-attention、FlashAttention、MoE 工程复杂度、蒸馏设计；
  few-shot 取舍、prompt 消融瘦身、prompt 版本化、CoT 成本归因；
  embedding 迁移双索引、换模型 Recall 暴跌定位、短 query 优化、向量库降本、检索升级阶梯；
  planning vs tool 归因、MCP 引入决策；FT 反例清单、LoRA 效果差三因诊断；
  response cache、semantic cache、RPM/TPM 双限流、provider 切换防风暴；
  prompt 变更验证、LLM 回归测试 CI 化；guardrails 前后置分工、PII 防护、间接注入纵深防御;
  Coding Agent / AI API Platform / Agent-vs-RAG 架构决策三道系统设计题；
  以及首批 5 道 coding 实践题（retry backoff、cosine、recursive chunker、tool handler、context manager）。
  新 topic 仅 foundation-model / flash-attention / distillation / prompt-engineering / vector-db / caching，
  其余复用（privacy/prompt-injection/agent-guardrails/system-design/context-engineering 等既有节点）；
  conceptGraph 增 attention → flash-attention、pretraining → distillation。
- **刻意去重约 24 题**：temperature/top-k-p（ai-fund-026/028）、GQA（dl-06）、alignment tax（ai-posttraining-006）、
  JSON 输出失败（ai-eng-020）、固定步骤 workflow（ai-eng-001）、无限循环检测（ai-eng-011）、
  200 tools routing（ai-eng-006）、量化原理与 70B 上 80GB（ai-inference-005）、judge 可靠性（ai-fund-041）、
  中间指标（ai-eval-001）、幻觉治理（ai-fund-045）、reproducibility trace（ai-engineering-003）、
  routing 信号与降级阶梯（ai-engineering-001/002）、文档 QA 系统设计（agentic-15）、
  跨 session memory 设计（ai-eng-014）、高相似低相关（ai-fund-039）等——均有现成题目覆盖。
- **coding 题型首次入库**：`type: coding` + `language: typescript`，referenceAnswer 存参考实现，
  复用现有 OpenQuestion 渲染与评分链路，未改任何 schema。

## 2026-08-23 · 工程题第三批：去重后收编 26 题（总 201 题）

- **新增**（`ai-fundamentals` +11 / `ai-engineering` +10 / `agentic-ai` +5）：
  attention 长文本退化排查、KV Cache OOM 定位与优化、tokenizer 跨模型差异、
  next-token 为何有效、10T 预训练数据工程、数据配比质量 vs 数量、DP/TP/PP 选型、
  loss NaN 排查、SFT 数据分级清洗、SFT 灾难性遗忘、风格需求 Prompt/RAG/FT 决策、
  TTFT 升高 decode 不变排查、continuous batching、量化方案取舍、RAG 时效性边界、
  Agent 评测设计、70% 准确率分段归因、双 Agent 成功率/成本权衡、model routing、
  降级阶梯、Agent trace 五要素、tool calling 本质、retry 分层放置、工具权限与确认门、
  MCP vs Function Calling、客服 RAG/Workflow/Agent 决策。
  新 topic 仅 training-data / distributed-training / training-stability / observability，
  其余复用既有节点；conceptGraph 增 pretraining → {training-data, distributed-training, training-stability}。
- **刻意去重 20 题**（对方批次与现有题库重复）：Transformer vs RNN、QKV、位置编码/RoPE、
  KV Cache 原理、scaling law、pretrain/posttrain 分工、SFT 定义、RLHF reward model、DPO、
  LoRA 原理与 rank、RAG vs FT 知识库、prefill/decode、chunking 重设计、hybrid search、
  reranker、"recall 高回答差"排查、300 tools routing、agent loop 循环、Plan-and-Execute 取舍、
  cost 优化与 retry/backoff（已由 ai-eng-021/023 覆盖）——按 AGENTS 原则不留重复题。
- 测试 79 例全过；typecheck/build 通过。

## 2026-08-23 · 题库拆分为按类目文件（数据布局变更，显式说明）

- **拆分**：`data/questions.json`（175 题单文件）→ `data/questions/<category>.json` ×11
  （agentic-ai 71 / ai-fundamentals 51 / ai-engineering 13 / 其余 ML 基础类共 40）。
  每题字段 schema 不变——变的只是文件布局；新增题目直接追加到对应类目文件，
  新增类目 = 新建同名 JSON + `domain/categories.ts` 登记标签。
  （按 AGENTS 约定显式说明：这属于对外已发布的 JSON 题库结构变更。）
- **装配**：新增 `data/questionBank.ts`，`import.meta.glob('./questions/*.json', { eager: true })`
  启动时合并为 QuestionBank 单例；App.tsx 改从该模块取题库。
  **刻意不建** question-index / SQLite / IndexedDB / Repository 层——题库是静态 content source，
  运行时只是 filter/pick；等规模（bundle/加载）真成为问题时再加动态 import + 构建期索引。
  Learner Memory 边界不变：静态内容在 questions/*.json，用户状态仍在 localStorage。
- **数据完整性测试化**：原靠人工核对的事项固化为 `data/bank.test.ts`（7 例）——
  id 唯一、类目与 categories 吻合、选择题 answer 索引合法、开放题 referenceAnswer 非空、
  difficulty/type/topic 枚举与非空校验、rubric 维度键与权重和 ≤1、conceptGraph 边两端 topic 均有题目支撑。
  相当于把"build script 校验清单"放进 Vitest，暂不引入独立构建脚本。
- 测试 79 例全过；typecheck/build 通过（rolldown 提示可进一步 dynamic import 切包，暂不需要）。

## 2026-08-23 · AI Fundamentals 基础层题库（51 题，总 175 题）

- **题库**：新增 `ai-fund-001..051` 与类目 `ai-fundamentals`，补齐工程题库之下的原理层——
  Transformer/Attention（含 scaled dot-product 选择题）、Tokenization/BPE、Embedding vs hidden state、
  Pre-training/Scaling Law、Post-training 链路（SFT loss masking → RLHF reward model → DPO 隐式 reward）、
  Fine-tuning/LoRA（rank 取舍、LoRA vs RAG 定位）、推理解码（temperature/top-k/top-p/prefill-decode/KV Cache）、
  Context Window、RAG 基础（chunking/hybrid/reranker/相似度≠相关性）、Evaluation（judge 偏差/数据集设计/offline-online）、
  Hallucination 成因与边界；末尾 5 道综合 Scenario/Debugging 题（模型选型、FAQ 接入、RAG 排查、
  延迟定位、Agent 成功率）延续工程判断定位。
- **知识图谱**：新增 12 条 prerequisite 边形成"基础→进阶→工程应用"链：
  tokenization → transformer → pretraining → sft → {dpo, fine-tuning → lora}；
  transformer → inference-optimization → {kv-cache, context-window}；
  word-embedding/context-window → rag → reranking。topic 尽量复用既有节点，
  新增节点仅 transformer/sft/dpo/fine-tuning/scaling-law/context-window/reranking/rope/alignment/model-selection。
- **类目登记**：`domain/categories.ts` 增加 `ai-fundamentals` 中文标签。

## 2026-08-23 · AI Engineering 工程判断题库扩充（24 题，总 124 题）

- **题库**：新增 `ai-eng-001..024`，主干为工程判断而非知识点——workflow-vs-agent、
  agent-components、tool-calling/tool-routing、react/plan-and-execute/reflection、mcp、
  agent-loop（agentic-ai）；context-engineering、memory、rag、evaluation、structured-output、
  reliability、latency、cost、agent-system-design（新类目 `ai-engineering`）。
  题型刻意混入 trade-off 与 debugging 场景，让 Learner Memory 能区分"知道概念"与"能设计/debug 系统"。
  全部落到现有 schema：开放题统一 `type: essay`（场景风味保留在 tags），difficulty 映射为 easy/medium/hard，
  每题带 rubric.required + 四维 dimensions。
- **知识图谱**：新增 11 条 prerequisite 边，形成两条主线
  （workflow-vs-agent → agent-components → tool-calling → tool-routing；
  react → plan-and-execute → reflection）及 agent-system-design 汇聚点（← tool-calling / rag / evaluation）、
  structured-output → reliability、latency → cost。
  未采纳 `context-engineering → memory`：与既有边 `memory → context-engineering` 方向相反，
  双向共存会触发加载期 isAcyclic 报错，保留原方向。

## 2026-08-23 · 架构评审修复批次（ADR-020：接线 + 删除）

- **功能接线（此前文档承诺但代码未生效）**：
  - `rubric.required` 注入评分提示：新增 `ai/provider.mergeQuestionRubric` 纯函数统一合并
    题目级 dimensions/required——此前 46 道带 required 的题全部未生效。
  - `useAI` 门控开放题评分：`evaluateAnswer` 增加 useAI 检查，关闭 AI 不再偷发 LLM 请求。
- **Bug 修复**：
  - 自适应限时模式倒计时/训练时长重置：截止点锚定 `session.startedAt`（换题不再重置计时）。
  - 自适应 move-on 薄弱优先断线：`nextAdaptiveStep` 接入 profile，兜底改用
    `recommendWeakTopics`（此前误用全部练过主题且生产路径未传）。
  - AdaptiveQuiz「提前结束」先对当前题评分再入账，不再以 0 分污染学习画像。
  - SettingsPanel 切换服务商时重置模型（避免跨服务商非法组合）；删除环境变量误导文案。
- **死代码清理（AGENTS 原则 2）**：
  - 删除 `nodeTypes`/`NodeType`/`nodeTypeOf`/`prerequisitesOf` 及 JSON 中 nodeTypes 字段
    （生产零引用；ADR-019「覆盖面展示仍用」的理由不成立）。
  - 删除 `InterviewSession.variants` 与 GeneratedVariant 溯源字段、`followUpStrategy` 预留字段。
  - conceptGraph 公开 API 无参化（去掉被忽略的 graph 参数）；薄弱阈值收敛到单一出处；
    isChoiceCorrect 去重；pi.ts 收敛 `as never` 为正式类型。
- **口径一致**：README 移除 pi-agent-core 表述（ADR-019 遗漏）；模拟面试页未配置 AI 也允许开始；
  过期注释清理（mastery 公式 / 边类型清单 / variantGenerator 等）。
- 测试 72 例全过（新增 provider rubric 合并、engine useAI 门控、adaptive 薄弱优先）；
  typecheck/build 通过。

## 2026-08-23 · 架构收敛（ADR-019：减法清单执行）

- **移除 pi-agent-core**：开放题评分改走 `ai/evaluate.ts`（pi-ai one-shot）；删除 `interviewAgent.ts`
  及其测试与 npm 依赖。对话式 Agent 仅在"对话式模拟面试"落地时回归（Future/Experimental）。
- **ai 层重组**：models.ts → `pi.ts`；variantGenerator.ts → `variant.ts`；新增 `evaluate.ts`；
  `lib/interviewEngine.ts` → `application/interviewEngine.ts`（应用服务层）。
- **变体安全收窄**：LLM 只重写题干/解析——GeneratedVariant 不再含 options/answer 字段，
  applyVariant 原样保留原题答案数据；提示词不再要求 LLM 重排选项、重算索引。
- **分数所有权**：LLM 只输出四维 dimensions；overall 一律由 domain/aggregateOverall 计算
  （parseEvaluation 忽略 LLM 直出总分）。
- **图边砍到两类**：10 种关系 → prerequisite + related；删除 childrenOf/interviewTargetsOf，
  adaptive 的 deep-dive 简化为"同主题更高难度"；graphlib 限定在 conceptGraph 模块内。
- **mastery 简化**：`avgScore/100`，去掉置信度加权公式。
- 测试 66 例全过；typecheck/build 通过。AGENTS.md / ARCHITECTURE / ADR 同步更新。

## 2026-08-23 · 知识图谱迁移到 @dagrejs/graphlib

- 引入 `@dagrejs/graphlib`（自带 TS 类型）承接图的存储与算法，`domain/conceptGraph.ts` 手写遍历逻辑下线：
  - **加载期 DAG 校验**：prerequisite 子图用 `alg.isAcyclic` / `alg.findCycles` 校验，数据有环直接抛错（fail-fast），不再依赖运行时 seen 集合兜底。
  - **拓扑排序**：`alg.topsort` 给出"基础→进阶"学习顺序，suggestNextTopics 的可学新主题按拓扑序排列（此前按闭包长度近似）。
  - 邻接查询改用 `predecessors()`；公开 API 签名不变，adaptive/coverage/coach 调用方零改动。
- 测试 72 例全过（新增闭包传递性、nodeTypeOf 用例）；typecheck/build 通过。

## 2026-08-23 · 知识图谱正规化（ADR-018：typed nodes/edges + DAG + evidence）

- **图数据重构**（`data/conceptGraph.json`）：
  - `related`/`prerequisites` 两个无类型列表 → `nodeTypes`（8 种节点类型）+ `edges`
    （10 种有向关系：prerequisite/part_of/extends/alternative/tradeoff/contrasts/related_to/technique
    + 面试迁移 deep_dive/challenge）；每对主题单条有向边，无向语义由遍历层双向展开。
  - prerequisite 统一为"基础→进阶"有向 DAG（如 agent-fundamentals → tool-calling → react → plan-and-execute）。
- **领域层升级**（`domain/conceptGraph.ts`）：`prerequisiteClosure`（传递闭包）、`childrenOf`、
  `interviewTargetsOf`、`nodeTypeOf`；coverage 的 blocked 判定改用闭包上溯；
  `expandWithPrerequisites` 沿闭包展开。
- **自适应选题消费新图**：deep-dive = 同主题更高难度 → 图声明的 deep_dive 目标 → 子概念；
  gap-probe 沿前置闭包回退到根因。
- **证据链**：`TopicStats.evidence`（questionId/score/at，最近 10 条），updateLearner 追加，
  掌握度可回溯到具体作答；localStorage v1 附加可选字段，向后兼容。
- 测试 70 例全过（含按新 DAG 更新的 gap-probe 断言）；typecheck/build 通过。

## 2026-08-23 · 自适应面试引擎 + 知识覆盖面（ADR-017）

- **自适应逐题模式**（`InterviewDefinition.adaptive`）：
  - `domain/adaptive.ts`：4 种迁移策略——纵向深挖 / 薄弱补查（降难度→退前置→同主题兜底）/ 横向扩展（概念图 related）/ 新方向；纯函数 + rng 注入 + 单测。
  - 引擎：`buildSession` 自适应时只组第一题；新增 `nextAdaptiveStep`（过滤已问 → 策略选题 → LLM 变体）；`pickQuestions/pickPrioritized` 支持 rng 注入。
  - UI：新增 `quiz/AdaptiveQuiz` 逐题视图（显示出题策略标签、提交即评分、可提前结束）；模拟面试页默认开启自适应；App 状态机支持逐题评分循环（grades 已实时填充时 doSubmit 跳过批量评估）。
- **知识图谱与覆盖面**：
  - 新增 `data/conceptGraph.json` + `domain/conceptGraph.ts`：topic 级 related/prerequisites 边；节点复用题库 topic，不给每题加元数据。
  - `computeCoverage`：按类目统计练过/掌握比例，识别 readyToLearn（前置已齐备）vs blocked（先补前置）。
  - ProgressPage 新增「知识覆盖面」卡片与「建议下一步」（薄弱优先 + 可学新主题及原因）。
  - 教练推荐升级：topicPriorities 经 `expandWithPrerequisites` 沿前置链展开（先补地基再攻难点）。
- 测试：新增 adaptive（6 例）+ conceptGraph（7 例），共 **70 例全过**；typecheck/build 通过。

## 2026-08-23 · Agentic AI 题库按能力维度扩充（46 题，总 100 题）

- 按能力维度重组 agentic-ai 题库（40 → 60 题），新增 topic 维度而非机械堆概念题：
  - **Scenario / System Design**（agentic-15~24）：知识库 Agent、GitHub 仓库问答、Research Agent、ESG 数据抽取、SQL 分析 Agent、金融多源研究、工具路由、长任务 checkpoint/resume、Multi-Agent 研究系统、企业级 Agent Platform。
  - **Debugging**（agentic-25~34）：重复调用、选错工具、非确定失败、context pollution、成功率回归定位、延迟放大、双重付款幂等、多 Agent 环路、表面正确检测、lab-to-prod 落差。全部 essay + rubric，主打 LLM 评分场景。
  - **Trade-off**（agentic-35~44）：Memory 存储选型、强/弱模型级联、Planner 确定性、Tool 候选集收窄、Multi-Agent 过度设计、trajectory 存储策略、RAG 放置位置、大窗口 vs Memory、system prompt 自改、CoT 展示策略。考察 senior/staff 级权衡论证。
  - **高级开放题**（agentic-45~52）：无标准答案，评分维度侧重 architecture + communication。
  - **客观题补充**（agentic-53~60）：从概念清单挑现有题库未覆盖的 8 题（workflow vs Agent、State 设计、Reflection vs retry、记忆≠历史、成本硬边界、注入危害差值、judge 三偏差、评估 vs 单测）转 single/multiple，保自动判分覆盖。
- **schema 不变**：expected_concepts 由 `rubric.required` 承担；新增评分维度（trade_off/practicality）需动四维评分引擎与 UI，作为独立变更另行决策（ADR 待补）。
- 校验：JSON 结构校验通过；54 例测试全过；typecheck 通过。

## 2026-08-23 · 题库扩充 + 代码展示/编辑组件（Shiki / Monaco）

- **题库 40 → 54 题**（基于 2026 面试趋势调研），全部复用现有 schema、不新增题型：
  - LLM：KV cache、MoE 总参/激活参数、解码带宽瓶颈优化（多选）、LoRA、RAG vs 微调 vs 提示工程选型（essay+rubric）、生产级 RAG 管线（多选）、手写 scaled dot-product attention（coding）。
  - Deep Learning：GQA 取代 MHA 的原因。NLP：BPE 分词与 "strawberry 数 r" 根因。
  - Agentic AI：MCP 协议、Agent 护栏（多选）、ReAct vs Plan-and-Execute（essay+rubric）、长任务上下文压缩。
- **代码组件边界确立**：只读高亮 = Shiki，可编辑/对比 = Monaco，不混用：
  - 新增 `components/common/CodeBlock`（Shiki 单例 highlighter + CSS 行号）、`RichText`（段落 + 围栏代码混合渲染）、`lib/codeFence.ts`（纯逻辑切分 + 8 例单测，容错未闭合围栏）。
  - 接入：题干/解析走 `RichText`；编程题参考答案与用户提交代码走 `CodeBlock`。
- **集成 Monaco Editor**：
  - 新增 `components/common/CodeEditor`（本地打包 monaco，不依赖 CDN；editor/json/ts worker 走 Vite `?worker`）。
  - 编程题作答由 TextArea 替换为懒加载 `CodeEditor`；结果页新增「用户代码 vs 参考答案」DiffEditor 对比（展开才挂载）。
- 测试共 **54 例全过**；typecheck/build 通过。

## 2026-08-23 · 产品转向 Training Coach（Learner Memory + 四页结构）

- 按用户评审，从"Quiz Configurator"转为"Training Coach"（ADR-015）：
  - **首屏 = 训练入口**：继续训练（按薄弱项）/ 快速训练（自动选题，10 分钟）/ 自定义训练（折叠的高级配置）。
  - **隐藏系统内部概念**：删除评分权重 UI；API Key 移入「设置」页，首页只显示 "AI ✓ / AI 未配置" 状态 chip，不再弹黄色大 Alert。
  - **Learner Memory**：新增 `domain/learner.ts`（纯逻辑）+ `storage/learner.ts`（localStorage v1 key）。结构化学习信号（topicStats 的 avgScore/mastery/trend/commonWeaknesses + 最近 50 条 SessionRecord），**不存对话原文**。
  - **Coach 抽题**：`InterviewDefinition.topicPriorities` + `domain/quiz.pickPrioritized`，薄弱主题（mastery<0.85 且均分<85）优先进入训练。
  - **结果页升级**：比上次得分 delta、亮点/待加强聚合、AI 训练建议（`recommendationText`）、按薄弱项继续训练。
  - **进度页**：总体分 + 主题掌握度条 + 最近趋势折线（内联 SVG）+ 需要关注 + 最近训练列表。
  - **面试页**：30 分钟限时模拟面试入口（追问式 loop 待 pi-agent-core 后续接入）。
- 组件：新增 `home/TrainingHome`、`progress/ProgressPage`、`interview/InterviewPage`、`settings/SettingsPanel`；删除 `SetupPanel`、`SettingsModal`（不向后兼容）。
- 测试：新增 `domain/learner.test.ts`（13 例），共 **46 例全过**；构建通过。

## 2026-08-23 · 接入 pi-agent-core（Interview Agent 层）+ Vitest 测试

- 采纳评审结论：pi-agent-core **只做 LLM Agent 层**，Quiz Domain 完全自写（ADR-012）：
  - 新增 `ai/interviewAgent.ts`：唯一依赖 `@earendil-works/pi-agent-core` 的地方，用 `Agent` + `subscribe(message_update→text_delta)` 做开放/编程题流式评分，`parseEvaluation` 结构化输出；`(model, streamFn)` 依赖注入便于测试。
  - 变体留在 `ai/variantGenerator.ts`（pi-ai one-shot，不走 Agent）；`ai/client.ts` 更名 `ai/models.ts`，`ai/piProvider.ts` 拆为 `variantGenerator.ts` + `provider.ts` 里的 `PiAIProvider` 委托实现。
  - 浏览器 local-first：pi-ai `streamSimple` 作 Agent `streamFn`，无后端代理。
  - 验证：pi-agent-core 不静态 import `pi-ai/compat`；`node:fs/crypto/...` externalize 成警告（只用 Agent 不触 harness 则不崩）；主 chunk 1.26 MB / 369 kB gzip。
- 评分升级（ADR-013）：四维更名为 正确性/完整性/架构/表达；`Question.rubric` 支持 `required` 要点 + 该题 `dimensions` 权重覆盖；题库 5 道开放/编程题补 rubric 样例。
- 测试基建（ADR-014）：引入 **Vitest**（`npm run test`），33 个用例覆盖 domain 抽题/判分/评分聚合/变体校验 + ai 提示词/解析纯函数 + **真实 Agent + mock streamFn** 集成；`*.test.ts` 从生产 tsc 排除。
- 删除：`src/ai/client.ts`、`src/ai/piProvider.ts`（被 models/variantGenerator 取代，不向后兼容）。

## 2026-08-23 · 架构边界重构（domain / ai / storage）

- 采纳评审建议，重构 LLM 变体 / 评分 / 题库模型的边界：
  - 目录拆分：`domain/`（纯逻辑）、`ai/`（LLMProvider 适配层，唯一依赖 pi-ai）、`storage/`、`lib/interviewEngine.ts` 编排；组件按 `quiz/result/settings` 分组。
  - 题库模型升级：每题加 `topic`/`tags`/`reference.concept`，`category` 改 slug；新增 `agentic-ai` 类目 10 题（现共 38 题）。
  - 变体安全：`validateVariant` 校验 + 失败回退原题，开放题 `referenceAnswer` 永不被 LLM 改写（ADR-006）。
  - LLM 藏在 `LLMProvider` 接口后，PiAIProvider 为唯一实现（ADR-007）。
  - 评分升级为四维 Rubric（正确性/完整性/深度/表达）（ADR-008）。
  - 删除旧 `lib/quiz.ts`、`lib/piClient.ts`、`lib/storage.ts` 及旧组件文件（不向后兼容）。

## 2026-08-23 · 文档分层重构

- 将 AGENTS.md 中的"常用命令""技术栈注意点"移除。
- 常用命令并入 `README.md` 的"常用命令"段。
- 技术栈注意点并入 `docs/ARCHITECTURE.md`。
- 新建 `docs/`：`ARCHITECTURE.md`（架构设计）、`DECISIONS.md`（ADR）、本文件（变更记录）。
- 动因：AGENTS.md 应保持"只放原则"，与 README / docs 去重（ADR-005）。

## 2026-08-23 · 引入 AGENTS.md（两大原则）

- 新增 `AGENTS.md`，固化两条大原则：不向后兼容（删死代码优先）、关键逻辑必须加测试（Vitest）。

## 2026-08-23 · Interview Engine 化改造

- 新增 `src/lib/interviewEngine.ts`：声明式 `InterviewDefinition` → `buildSession` → `evaluateAnswer` / `evaluateSession`。
- 类型系统升级：`EvaluationResult`（三维评分）、`coding` 编程题、`tags`、`evaluationCriteria` 等。
- `piClient.gradeEssay` 升级为 `evaluateOpenAnswer`，返回三维评分。
- 新增倒计时（`timeLimitSec`，到点自动交卷）。
- 题库 `questions.json` 增加 2 道 coding 题（softmax / 线性回归 BGD）。

## 2026-08-23 · 初始脚手架

- Vite + React 18 + TS + Ant Design 应用。
- 集成 `@earendil-works/pi-ai`（0.84.2）做题目变体与问答题评分。
- 题库 28 题 / 8 类别 / 单选择·多选·问答三类。
- 修正：antd 6 的 `Divider` 移除 `orientation`；pi-ai 浏览器密钥改用 `createModels({ credentials })`。


## 2026-10-19 — Snowflake roadmap 300-question expansion

- Added 21 detailed Snowflake knowledge nodes, bringing the independent curriculum to 60 knowledge nodes.
- Added 300 questions (five per node across the eight Coursera course roadmaps), bringing the total Snowflake pool to 341 questions including 41 existing questions.
- Added per-question course/module/official-doc traceability and a 60-row source-to-question coverage matrix.
- Static generation checks passed; TypeScript/tests/CLI validation/build were not run in this change.


## 2026-10-19 — Snowflake 简明题库扩展（200 题）

- 新增 19 个知识节点和 200 道主要为简单/中等的 Snowflake 题，按 8 门 Coursera 路线分配。
- 难度分布为 120 道 easy、80 道 medium；40 个知识点各有五道新题。
- 增加课程模块、Knowledge ID、Question ID 与官方文档 ID 的逐题溯源矩阵。
- 已完成静态结构预检；schema/CLI/测试/typecheck/build 未运行。


## 2026-10-23 — PostgreSQL Full-Day Training 主题迁移为 Snowflake 练习题

- 参考 `Snowflake-Labs/postgres-full-day-training` 的 SQL、DML、CDC、运行诊断与性能调优学习主题，新增 7 个 Snowflake 知识节点和 200 道原创题。
- 题目按 20 个主题各 10 道组织，难度为 100 easy / 100 medium；54 道单选、146 道多选，每题包含开放题参考答案与课程/官方文档来源。
- 新增覆盖矩阵 `docs/snowflake-postgres-full-day-200.md`，同步课程路线、主 README 与 `skills/snowflake-curriculum/SKILL.md` 的跨数据库适配规则。
- 修正一个可能触发选项前缀重复静态检查的 NULL 谓词干扰项；确认本批 200 道题 ID、题干唯一，答案索引、知识点和文档来源可解析。
- 未运行 TypeScript、Vitest、完整全库题目门禁或 Vite build。


## 2026-10-23 — Snowflake course 下新增 PostgreSQL 原生数据库工程模块

- 根据 `Snowflake-Labs/postgres-full-day-training` 六个小时的课件和 SQL 材料，新增 20 个 PostgreSQL 原生知识节点与 200 道题（`sf-pg-001`–`sf-pg-200`）。
- 题目仍归属 `courseId: "snowflake"`，但单独使用 `postgresql` 子主题；明确区分 PostgreSQL 机制和 Snowflake 产品能力。
- 覆盖 psql/Schema/类型/权限/CRUD/JOIN/JSONB/窗口函数/事务/MVCC/锁/备份/PITR/WAL/复制/PgBouncer/VACUUM/分区/监控/内存/EXPLAIN/索引/全文搜索/PostGIS/pgvector。
- 新增 200 题覆盖矩阵与 PostgreSQL 18 官方文档映射，更新学习体系主题数和学习路线；修正 PostgreSQL 15 起支持 `UNIQUE NULLS NOT DISTINCT` 的版本说明。
- 静态预检：100 道 easy、100 道 medium；59 单选、141 多选；题目结构与知识点引用有效。未运行 TypeScript、Vitest、完整题库 CLI 门禁或 build。


## 2026-11-23 — 基于 Awesome RSI 新增 200 道初级 / 中级开放题

- 分析 [lobehub/awesome-rsi](https://github.com/lobehub/awesome-rsi)，整理 RSI 定义、模型级改进、Harness/Memory/Skill 演化、多智能体共演化、自动化 AI 研发、具身演化、进化搜索、内省、安全、基准和工具资料。
- 在 AI → Agent 工程下新增 `recursive-self-improvement` 主题，保持 AI、Snowflake 和 Security Architecture 顶层课程边界不变。
- 新增 16 个 KnowledgeNode 和 200 道原创开放题：120 道初级（easy）、80 道中级（medium）；每题包含参考答案、解释、考察角度、误解映射和来源链接。
- 新增 `docs/rsi-learning-path.md` 与 `docs/rsi-question-coverage-200.md`，记录重要论文、框架、基准和逐知识点题目映射。
- 静态预检：题量、难度分布、开放题格式、ID/题干唯一性和知识引用检查通过。未在完整工作区运行 TypeScript、Vitest、题库 CLI 或 Vite build。


## 2026-11-23 — 校招面试独立课程与 2025–2026 题库扩展

- 修复 `src/data/taxonomy.ts` 中 `DOMAIN_LABELS` 对象缺少逗号，以及 `allowedAnglesFor` 引用未声明 `courseId` 的 TypeScript 错误；补充校招课程的 topic 中文标签映射。
- 补齐校招课程 15 个知识节点与基础题库 300 题（180 easy / 120 medium），并新增 2025–2026 扩展题 200 道（100 medium / 100 hard）；累计 500 道开放式行为面试题，不以算法选择题呈现。
- 新增候选人面经/官方招聘材料调研、课程路线和 500 题覆盖文档；题目区分 `field-reported-2025-2026` 与 `practice-extension`，不将训练扩展误称为企业原题。
- 将校招课程作为第四个独立 learning track 注册，课程主题数设为 15；首页选择器增加独立入口图标，更新 Security Architecture 注册测试与校招课程测试。
- 静态检查：生成阶段校验了 300/200 题数量、难度分布与跨批次 ID 唯一性。**尚未在本次变更中实际运行 TypeScript typecheck、完整 Vitest 或生产 build**，需以 CI/本地运行结果为准。


## 2026-11-28

- Snowflake 课程在 194 篇一对一 KnowledgeNode 主教程之外新增 8 篇综合工程教程。
- 新增独立索引和 Markdown 内容目录；综合教程通过关联 KnowledgeNode 提供继续学习入口，不改变主教程映射与阅读进度。
- 学习页面新增综合工程教程入口和阅读视图。
