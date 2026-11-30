#!/usr/bin/env node
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

const root = process.cwd();
const articleRoot = 'src/content/courses/snowflake/articles/';
const integratedRoot = 'src/content/courses/snowflake/integrated/';
const manifestPath = resolve(root, 'src/content/courses/snowflake/index.json');
const integratedManifestPath = resolve(root, 'src/content/courses/snowflake/integrated/index.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const integratedManifest = JSON.parse(readFileSync(integratedManifestPath, 'utf8'));
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const strictAll = args.includes('--strict-all');
const baseIndex = args.indexOf('--base');
const base = baseIndex >= 0 ? args[baseIndex + 1] : undefined;

const boilerplatePatterns = [
  ['generic-platform-boundary', /Snowflake 的存储、计算与 Cloud Services 属于不同责任边界/],
  ['generic-snowflake-introduction', /Snowflake 平台基础。区分持久化对象、计算资源、元数据服务、会话上下文和授权主体/],
  ['generic-data-engineering-intro', /数据工程。将输入、摄取、转换、状态推进、目标写入和下游可见性分开观察/],
  ['generic-ai-governance-intro', /Cortex Agents、ML 与 CoCo。明确目标、工具\/模型边界、身份授权、输入输出、执行证据、评测和停止条件/],
  ['generic-scene-wrapper', /将场景转换为明确输入、状态变化和预期输出/],
  ['generic-context-wrapper', /落实时将这项要求放到实际输入、输出和运行上下文里验证/],
  ['generic-checklist-wrapper', /确认对象类型、当前 Role、Warehouse、Database 和 Schema/],
  ['generic-workload-wrapper', /用相同输入与代表性工作负载验证结果，并记录权限、成本和失败恢复影响/],
  ['generic-warehouse-scenario', /分析团队发现同一张表在不同 Warehouse 上表现不同/],
  ['generic-answer-meta', /回答时需要给出判断依据和验证方法，而不只是复述定义/],
  ['generic-topic-meta', /本教程只对应知识点[^。]{0,100}不把相邻知识点合并成一个大章/],
  ['generic-business-metric-copy', /业务指标必须定义分子、分母、过滤条件、时间口径、事实粒度和可加性。语义层能表达已确认的业务定义，却不能修复底层错误键、粒度或多对多关系/],
  ['generic-generic-test-question', /如何在实际系统中验证[“「][^”」]+[”」]/],
  ['generic-generic-failure-question', /当[“「][^”」]+[”」]不成立时，最可能需要检查哪些边界和证据/],
  ['generic-generic-correction', /回到本知识点的输入条件、执行边界和验证证据，确认判断成立的前提/],
  ['generic-generic-misconception', /认为.+完全相同[\s\S]{0,120}业务指标必须定义分子、分母/],
  ['generic-observability-wrapper', /日志解释发生了什么，指标观察趋势，Trace 关联跨步骤执行/],
  // Reject the two user-visible language defects that must not return in future lessons.
  ['unexplained-stream-offset-jargon', /普通\s*SELECT\s*可以反复查看[^。\n]{0,40}不推进\s*offset/i],
];

function normalize(text) {
  return text
    .normalize('NFKC')
    .replace(/\x60{3}[\s\S]*?\x60{3}/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/\|[^\n]*\|/g, ' ')
    .replace(/[#>*_~\-\s]+/g, ' ')
    .replace(/[，。；、,.!:：？?（）()\[\]{}"'“”‘’]/g, '')
    .trim()
    .toLocaleLowerCase();
}
function sections(markdown) {
  const result = new Map();
  let current = null;
  for (const line of markdown.split('\n')) {
    const heading = line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      current = heading[1].trim();
      result.set(current, []);
    } else if (current) {
      result.get(current).push(line);
    }
  }
  return new Map([...result].map(([key, lines]) => [key, lines.join('\n').trim()]));
}
function paragraphs(text) {
  return text.split(/\n\s*\n/)
    .map((part) => part.replace(/^\s*(?:[-*+] |\d+[.)] )/gm, '').trim())
    .filter((part) => part.length >= 60)
    .map((raw) => ({ raw, normalized: normalize(raw) }))
    .filter((part) => part.normalized.length >= 60);
}
function countMatches(text, regex) {
  return [...text.matchAll(regex)].length;
}
function loadEntry(entry, baseDir) {
  const path = baseDir + entry.file;
  const absolute = resolve(root, path);
  if (!existsSync(absolute)) return { id: entry.id, path, missing: true, sections: new Map(), refs: [] };
  const markdown = readFileSync(absolute, 'utf8');
  return { id: entry.id, path, markdown, missing: false, sections: sections(markdown), refs: entry.references ?? [] };
}

const docs = [
  ...manifest.articles.map((entry) => ({ ...loadEntry(entry, articleRoot), kind: 'article' })),
  ...integratedManifest.tutorials.map((entry) => ({ ...loadEntry(entry, integratedRoot), kind: 'integrated' })),
];
// Both node lessons and integrated tutorials use topic-specific headings.
// The audit checks the content of the sections that exist; it must not impose
// a shared outline on articles with different learning goals.
let changed = null;
if (strict) {
  if (!base) {
    console.error('严格模式必须提供 --base <git-ref>。');
    process.exit(2);
  }
  try {
    changed = new Set(execFileSync('git', [
      'diff', '--name-only', '--diff-filter=ACDMRT', base + '...HEAD',
    ], { encoding: 'utf8' }).split('\n').filter(Boolean));
  } catch (error) {
    console.error(`无法计算教程变更文件（base=${base}）：${error instanceof Error ? error.message : String(error)}`);
    process.exit(2);
  }
}
const articleManifestRepoPath = 'src/content/courses/snowflake/index.json';
const integratedManifestRepoPath = 'src/content/courses/snowflake/integrated/index.json';
const articleManifestChanged = !strict || changed.has(articleManifestRepoPath);
const integratedManifestChanged = !strict || changed.has(integratedManifestRepoPath);
const articleManifestTargetPaths = new Set();
const integratedManifestTargetPaths = new Set();
const articleMappingChangedPaths = new Set();
const integratedMappingChangedPaths = new Set();

function readBaseJson(path) {
  try {
    return JSON.parse(execFileSync('git', ['show', `${base}:${path}`], { encoding: 'utf8' }));
  } catch (error) {
    throw new Error(`无法读取基线索引 ${path}（base=${base}）：${error instanceof Error ? error.message : String(error)}`);
  }
}
function compareManifestEntries(previousEntries, currentEntries, signature, rootPath, targets, mappingChanges) {
  const previousById = new Map(previousEntries.map((entry) => [entry.id, entry]));
  const currentById = new Map(currentEntries.map((entry) => [entry.id, entry]));
  for (const entry of currentEntries) {
    const previous = previousById.get(entry.id);
    if (!previous || signature(previous) !== signature(entry)) targets.add(rootPath + entry.file);
    if (!previous || previous.file !== entry.file || previous.nodeId !== entry.nodeId || previous.knowledgeId !== entry.knowledgeId) {
      if (previous?.file) mappingChanges.add(rootPath + previous.file);
      mappingChanges.add(rootPath + entry.file);
    }
  }
  for (const entry of previousEntries) {
    if (!currentById.has(entry.id)) mappingChanges.add(rootPath + entry.file);
  }
}
if (strict && articleManifestChanged) {
  const previous = readBaseJson(articleManifestRepoPath);
  compareManifestEntries(
    previous.articles ?? previous.nodes ?? [],
    manifest.articles ?? [],
    (entry) => JSON.stringify({
      id: entry.id,
      nodeId: entry.nodeId,
      knowledgeId: entry.knowledgeId,
      file: entry.file,
      title: entry.title,
      kind: entry.kind,
      topic: entry.topic,
      level: entry.level,
      priority: entry.priority,
      summary: entry.summary,
      required: entry.required,
      misconceptions: entry.misconceptions,
      references: entry.references,
    }),
    articleRoot,
    articleManifestTargetPaths,
    articleMappingChangedPaths,
  );
}
if (strict && integratedManifestChanged) {
  const previous = readBaseJson(integratedManifestRepoPath);
  compareManifestEntries(
    previous.tutorials ?? [],
    integratedManifest.tutorials ?? [],
    (entry) => JSON.stringify({
      id: entry.id,
      file: entry.file,
      title: entry.title,
      description: entry.description,
      level: entry.level,
      estimatedMinutes: entry.estimatedMinutes,
      linkedKnowledgeNodeIds: entry.linkedKnowledgeNodeIds,
      references: entry.references,
    }),
    integratedRoot,
    integratedManifestTargetPaths,
    integratedMappingChangedPaths,
  );
}
const manifestTargetPaths = new Set([
  ...articleManifestTargetPaths,
  ...integratedManifestTargetPaths,
]);
const mappingChangedPaths = new Set([
  ...articleMappingChangedPaths,
  ...integratedMappingChangedPaths,
]);
const hasLearningContentChanges = !strict || [...changed].some((path) =>
  path.startsWith(articleRoot) ||
  path.startsWith(integratedRoot) ||
  path === articleManifestRepoPath ||
  path === integratedManifestRepoPath,
);
if (strict && !hasLearningContentChanges) {
  console.log('学习内容审计：本次变更没有课程教程或教材索引文件，跳过增量门禁。');
  process.exit(0);
}
const targets = changed
  ? docs.filter((doc) => changed.has(doc.path) || manifestTargetPaths.has(doc.path))
  : docs;

const structureProblems = [];
const qualityProblems = [];
const reviewNotes = [];
if (articleManifestChanged) {
  const articleIds = new Set(manifest.articles.map((entry) => entry.id));
  const articleFiles = new Set(manifest.articles.map((entry) => entry.file));
  if (articleIds.size !== manifest.articles.length) {
    structureProblems.push({ id: 'snowflake-course', path: 'src/content/courses/snowflake/index.json', problem: '文章 ID 必须唯一' });
  }
  if (articleFiles.size !== manifest.articles.length) {
    structureProblems.push({ id: 'snowflake-course', path: 'src/content/courses/snowflake/index.json', problem: '每篇文章必须使用独立文件；同一 KnowledgeNode 可以关联多篇文章' });
  }
  if (manifest.articles.some((entry) => !entry.knowledgeId || entry.nodeId !== entry.knowledgeId)) {
    structureProblems.push({ id: 'snowflake-course', path: 'src/content/courses/snowflake/index.json', problem: '每篇文章必须明确关联一个有效的 KnowledgeNode ID' });
  }
}
if (integratedManifestChanged && new Set(integratedManifest.tutorials.map((entry) => entry.file)).size !== 8) {
  structureProblems.push({ id: 'snowflake-integrated-course', path: 'src/content/courses/snowflake/integrated/index.json', problem: '8 篇串联教程的文件路径必须唯一' });
}
if (integratedManifestChanged && integratedManifest.tutorials.length !== 8) {
  structureProblems.push({ id: 'snowflake-integrated-course', path: 'src/content/courses/snowflake/integrated/index.json', problem: `综合教程数量应为 8，实际为 ${integratedManifest.tutorials.length}` });
}
const mappedFiles = new Set(manifest.articles.map((entry) => entry.file));
const mappedIntegratedFiles = new Set(integratedManifest.tutorials.map((entry) => entry.file));
for (const file of readdirSync(resolve(root, articleRoot)).filter((name) => name.endsWith('.md'))) {
  const filePath = articleRoot + file;
  if (!mappedFiles.has(file) && (!strict || changed.has(filePath) || mappingChangedPaths.has(filePath))) {
    structureProblems.push({ id: file, path: filePath, problem: '文章文件未映射到任何 KnowledgeNode' });
  }
}
for (const file of readdirSync(resolve(root, integratedRoot)).filter((name) => name.endsWith('.md'))) {
  const filePath = integratedRoot + file;
  if (!mappedIntegratedFiles.has(file) && (!strict || changed.has(filePath) || mappingChangedPaths.has(filePath))) {
    structureProblems.push({ id: file, path: filePath, problem: '综合教程文件未映射到 integrated manifest' });
  }
}
const paragraphIndex = new Map();
const changedIds = new Set(targets.map((doc) => doc.id));
const pendingSources = [];
const sourceMissing = [];
for (const doc of docs) {
  const isTarget = !strict || changedIds.has(doc.id);
  if (doc.missing) {
    if (isTarget) structureProblems.push({ id: doc.id, path: doc.path, problem: '文件不存在' });
    continue;
  }
  const headingsToIndex = [...doc.sections.keys()];
  for (const heading of headingsToIndex) {
    const sectionContent = doc.sections.get(heading) ?? '';
    // Reference lists are intentionally reusable across lessons; shared source links are not duplicated lesson content.
    if (heading.trim() === '参考资料') continue;
    if (isTarget && doc.kind === 'integrated' && (!sectionContent.trim())) {
      structureProblems.push({ id: doc.id, path: doc.path, problem: `缺少内容章节：${heading}` });
    }
    for (const paragraph of paragraphs(sectionContent)) {
      const key = `${doc.kind}::${heading}::${paragraph.normalized}`;
      const group = paragraphIndex.get(key) ?? { kind: doc.kind, heading, paragraph: paragraph.raw, ids: [] };
      group.ids.push(doc.id);
      paragraphIndex.set(key, group);
    }
  }
  if (doc.refs.some((reference) => reference.verifiedAt === '待核验')) pendingSources.push(doc.id);
  if (!doc.refs.length) sourceMissing.push(doc.id);

  if (isTarget && doc.kind === 'article') {
    const sectionText = [...doc.sections.values()].join('\n');
    const problem = doc.sections.get('本节要解决的问题') ?? '';
    const scenario = doc.sections.get('场景分析') ?? '';
    const tests = doc.sections.get('自测') ?? '';
    const scenarioHasPlaceholder = /将场景转换为明确输入|逐项检查本节核心要求|请拆分对象、执行和访问边界/.test(scenario);
    const testsHaveTemplate = /如何在实际系统中验证|不成立时，最可能需要检查哪些边界和证据|回答时需要给出判断依据/.test(tests);
    const testQuestionCount = countMatches(tests, /^\s*\d+[.、．)]\s+/gm);
    const testsAreSubstantive = tests.trim().length > 0 && !testsHaveTemplate && testQuestionCount >= 2;
    const genericReference = doc.refs.some((reference) =>
      /核对.+涉及的产品行为、配置边界和工程机制|用于核对本综合教程涉及的产品行为、配置边界和工程机制|用于核对本教程涉及的产品行为、配置边界和工程机制/.test(reference.relevance ?? ''),
    );
    const referenceSection = doc.sections.get('参考资料') ?? '';
    const canonicalUrl = (value) => value.trim().replace(/\/+$/, '');
    const articleReferenceUrls = new Set(
      [...referenceSection.matchAll(/\]\((https?:\/\/[^)]+)\)/g)]
        .map((match) => canonicalUrl(match[1])),
    );
    const manifestReferenceUrls = new Set(
      doc.refs.map((reference) => canonicalUrl(reference.url ?? '')),
    );
    const referencesAreConsistent =
      articleReferenceUrls.size > 0
      && manifestReferenceUrls.size === doc.refs.length
      && doc.refs.every((reference) => articleReferenceUrls.has(canonicalUrl(reference.url ?? '')))
      && [...articleReferenceUrls].every((url) => manifestReferenceUrls.has(url));
    const codeBlockCount = countMatches(
      doc.markdown,
      /(?:~~~|\x60{3})[a-z0-9_-]*\s+[\s\S]*?(?:~~~|\x60{3})/gi,
    );
    const tableRowCount = countMatches(doc.markdown, /^\|.*\|$/gm);
    const scenarioVisible = scenario
      .replace(/~~~[\s\S]*?~~~/g, ' ')
      .replace(/\x60{3}[\s\S]*?\x60{3}/g, ' ')
      .trim();
    const scenarioHasInspectableDetail =
      scenarioVisible.length >= 160
      && /订单|客户|文件|批次|角色|权限|Catalog|Warehouse|Task|Snapshot|Manifest|表|字段|指标|模型|报告|分区/i.test(scenarioVisible)
      && /查询|写入|更新|删除|提交|切换|匹配|过滤|Join|加载|刷新|重试|聚合|对账|比较|验证|检查|恢复|隔离|迁移|告警|分析|共享|分发|协作|安装|授予|审查|权限|治理|撤销|发布/i.test(scenarioVisible)
      && /检查|验证|对账|比较|观察|记录|确认|区分|排查|测试|保留|回滚|修复|切换|审查|授予|评估|审核|选择|选型|适合|采用|定义|限制|计划|迁移|决定|授权|分发/i.test(scenarioVisible);
    const proseExampleSections = [...doc.sections.entries()]
      .filter(([heading]) => /场景|案例|示例|为什么|如何|怎样|什么时候|何时/.test(heading))
      .map(([, body]) => body
        .replace(/~~~[\s\S]*?~~~/g, ' ')
        .replace(/\x60{3}[\s\S]*?\x60{3}/g, ' ')
        .replace(/^\|.*\|$/gm, ' ')
        .trim())
      .filter((body) => body.length >= 160
        && /查询|写入|读取|更新|删除|切换|检查|验证|对账|刷新|重试|提交|恢复|扫描|聚合|授权|执行|模型|表|文件|订单|客户|Warehouse|Catalog|Agent/i.test(body));
    const hasInspectableExample = codeBlockCount > 0 || tableRowCount >= 3
      || scenarioHasInspectableDetail
      || proseExampleSections.length > 0
      || /例如|假设|样例|一笔订单|一条记录|输入为|输出为|案例/.test(sectionText);
    const visibleText = sectionText
      .replace(/~~~[\s\S]*?~~~/g, ' ')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .trim();
    const checks = [
      [visibleText.length > 0, '文章没有可读的实质正文'],
      [!problem.trim() || !/围绕 Snowflake 的.+掌握.+在真实数据源、结构化分析、非结构化证据和生产治理方面的应用/.test(problem), '问题定义仍是课程元说明，没有具体读者问题'],
      [!scenario.trim() || !scenarioHasPlaceholder, '场景分析仍是模板句式'],
      [testsAreSubstantive, '自测缺失、题目不足两道或仍是模板句式'],
      [doc.refs.length >= 1 && doc.refs.every((reference) => reference.verifiedAt !== '待核验'), '缺少已核验来源引用'],
      [referencesAreConsistent, '正文参考资料与 manifest 来源清单不一致'],
      [!genericReference, '参考资料说明仍是通用模板，未说明与本篇的具体关系'],
    ];
    for (const [passed, message] of checks) {
      if (!passed) qualityProblems.push({ id: doc.id, path: doc.path, problem: message });
    }
    if (!hasInspectableExample) {
      reviewNotes.push({ id: doc.id, path: doc.path, problem: '未检测到可复核实例；请人工确认文章是否通过具体机制、反例或决策推演支撑结论。代码和表格不是必需形式。' });
    }
    for (const [name, pattern] of boilerplatePatterns) {
      if (pattern.test(doc.markdown)) qualityProblems.push({ id: doc.id, path: doc.path, problem: '模板残留：' + name });
    }
    const speculativeRootCauseHeadings = doc.markdown
      .split('\n')
      .filter((line) => /^#{2,4}\s/.test(line) && /(?:问题可能在|问题可能出在|偶发.{0,24}可能是|故障.{0,24}可能是)/.test(line));
    for (const heading of speculativeRootCauseHeadings) {
      reviewNotes.push({
        id: doc.id,
        path: doc.path,
        problem: '标题把未经验证的根因写成结论，需改成知识点或待排查问题：' + heading,
      });
    }
    const genericSectionHeadings = doc.markdown
      .split('\n')
      .filter((line) => /^#{2,4}\s*(?:本节要解决的问题|核心知识|工程实施步骤|场景分析|常见误区|完成标准)\s*$/.test(line));
    if (genericSectionHeadings.some((line) => /本节要解决的问题/.test(line))) {
      reviewNotes.push({
        id: doc.id,
        path: doc.path,
        problem: '使用了通用占位章节名“本节要解决的问题”；优先改成读者真正会问的具体问题。',
      });
    }
    if (genericSectionHeadings.length >= 3) {
      reviewNotes.push({
        id: doc.id,
        path: doc.path,
        problem: '多处使用相同的通用章节标签；检查是否把不同知识点硬套进同一目录，而不是按本篇内容组织。',
      });
    }
  }

  if (isTarget && doc.kind === 'integrated') {
    const visibleText = (text) => text
      .replace(/~~~[\s\S]*?~~~/g, ' ')
      .replace(/```[\s\S]*?```/g, ' ')
      .trim();
    const sectionEntries = [...doc.sections.entries()];
    const allSectionText = visibleText(sectionEntries.map(([, value]) => value).join('\n'));
    const processEntries = sectionEntries.filter(([heading]) =>
      /流程|链路|如何|怎样|从.*到|架构|实施|配置|落地|接入|发布|落实|步骤/.test(heading),
    );
    const decisionEntries = sectionEntries.filter(([heading]) =>
      /取舍|选择|怎么选|成本|边界|差异|平衡|责任|适用|适合|限制|比较|模式|分别/.test(heading),
    );
    const verificationEntries = sectionEntries.filter(([heading]) =>
      /验收|验证|检查|上线|恢复|证明|审计|测试|对账|监控/.test(heading),
    );
    const scene = visibleText(sectionEntries[0]?.[1] ?? '');
    const steps = visibleText(processEntries.map(([, value]) => value).join('\n'));
    const tradeoffs = visibleText(decisionEntries.map(([, value]) => value).join('\n'));
    const acceptance = visibleText(verificationEntries.map(([, value]) => value).join('\n'));
    const linked = doc.sections.get('关联知识点') ?? '';
    const references = doc.sections.get('参考资料') ?? '';
    const canonicalUrl = (value) => value.trim().replace(/\/+$/, '');
    const integratedBodyUrls = new Set(
      [...references.matchAll(/\]\((https?:\/\/[^)]+)\)/g)]
        .map((match) => canonicalUrl(match[1])),
    );
    const integratedManifestUrls = new Set(
      doc.refs.map((reference) => canonicalUrl(reference.url ?? '')),
    );
    const integratedReferencesAreConsistent =
      integratedBodyUrls.size > 0
      && integratedManifestUrls.size === doc.refs.length
      && doc.refs.every((reference) => integratedBodyUrls.has(canonicalUrl(reference.url ?? '')))
      && [...integratedBodyUrls].every((url) => integratedManifestUrls.has(url));
    const mermaidBlocks = [...doc.markdown.matchAll(/~~~mermaid\s*([\s\S]*?)~~~/gi)]
      .map((match) => match[1]);
    const diagramSource = mermaidBlocks.join('\n');
    const hasArchitectureDiagram =
      /\b(?:flowchart|graph)\s+(?:TB|TD|BT|RL|LR)\b/i.test(diagramSource)
      && countMatches(diagramSource, /-->|-.->|==>|---/g) >= 6;
    const stepCount = countMatches(doc.markdown, /^\s*\d+[.)]\s+/gm);
    const linkedArticleCount = countMatches(linked, /\]\([^)]*articles\/[^)]+\.md\)/g);
    const referenceLinkCount = countMatches(references, /\]\(https?:\/\//g);
    const matchedReferenceCount = doc.refs.filter((reference) =>
      reference.url && doc.markdown.includes(reference.url),
    ).length;
    const checks = [
      [scene.length >= 70, '开篇工程问题或场景说明不足（' + scene.length + ' 字符）'],
      [hasArchitectureDiagram, '缺少可读的架构流程图（' + mermaidBlocks.length + ' 个 Mermaid 图，边数不足或类型不符）'],
      [steps.length >= 100 && stepCount >= 5, '未找到足够的工程流程说明（' + steps.length + ' 字符，' + stepCount + ' 个编号步骤）'],
      [tradeoffs.length >= 120, '未找到足够的决策依据、方案差异或适用边界说明（' + tradeoffs.length + ' 字符）'],
      [acceptance.length >= 100, '未找到足够的验证、恢复或审计说明（' + acceptance.length + ' 字符）'],
      [allSectionText.length >= 1200, '综合教程正文内容不足（' + allSectionText.length + ' 字符）'],
      [linkedArticleCount >= 3, '关联节点教程链接不足（' + linkedArticleCount + ' 个）'],
      [
        doc.refs.length >= 2 && referenceLinkCount >= 2 && matchedReferenceCount >= 2,
        '参考资料不足或未与来源清单对应（正文 ' + referenceLinkCount + ' 个链接，元数据 ' + doc.refs.length + ' 条，匹配 ' + matchedReferenceCount + ' 条）',
      ],
      [integratedReferencesAreConsistent, '串联教程正文参考资料与 manifest 来源清单不一致'],
    ];
    for (const [passed, message] of checks) {
      if (!passed) qualityProblems.push({ id: doc.id, path: doc.path, problem: message });
    }
  }
}
const duplicates = [...paragraphIndex.values()]
  .filter((group) => group.ids.length > 1)
  .filter((group) => !strict || group.ids.some((id) => changedIds.has(id)))
  .map((group) => ({
    ...group,
    ids: [...new Set(group.ids)],
    repeatedWithinArticle: new Set(group.ids).size < group.ids.length,
    occurrences: group.ids.length,
  }))
  .sort((a, b) => b.ids.length - a.ids.length || a.heading.localeCompare(b.heading));

console.log('学习内容审计：' + targets.length + ' 篇教程；' + duplicates.length
  + ' 组重复段落（含同篇复用）；' + structureProblems.length + ' 处结构问题；'
  + qualityProblems.length + ' 处质量问题；' + reviewNotes.length + ' 条内容复核提示；'
  + pendingSources.length + ' 篇含待核验来源；' + sourceMissing.length + ' 篇缺少来源元数据。');
for (const item of duplicates.slice(0, 20)) {
  console.log(`  ${item.repeatedWithinArticle ? '同篇重复' : '跨篇重复'} [${item.kind} / ${item.heading}] · ${item.ids.length} 篇 / ${item.occurrences} 次：${item.ids.slice(0, 8).join(', ')}`);
  console.log(`    ${item.paragraph.replace(/\n/g, ' ').slice(0, 180)}`);
}
for (const item of structureProblems.slice(0, 30)) {
  console.log(`  内容结构 [${item.id}]：${item.problem}`);
}
for (const item of reviewNotes.slice(0, 30)) {
  console.log(`  内容复核 [${item.id}]：${item.problem}`);
}
for (const item of qualityProblems.slice(0, 50)) {
  console.log(`  内容质量 [${item.id}]：${item.problem}`);
}
if (pendingSources.length) {
  console.log(`  来源待复核：${pendingSources.slice(0, 16).join(', ')}${pendingSources.length > 16 ? ' …' : ''}`);
}
if (sourceMissing.length) {
  console.log(`  来源元数据缺失：${sourceMissing.slice(0, 16).join(', ')}${sourceMissing.length > 16 ? ' …' : ''}`);
}
// Missing code/table/scenario detection is advisory: some lessons teach a
// mechanism through prose, state transitions or a decision trace. Keep those
// notes visible for human review, but do not force every article to add code.
const blockingReviewNotes = reviewNotes.filter((item) =>
  !item.problem.startsWith('未检测到可复核实例；'),
);
if ((strict || strictAll) && (
  duplicates.length > 0
  || structureProblems.length > 0
  || qualityProblems.length > 0
  || blockingReviewNotes.length > 0
  || pendingSources.length > 0
  || sourceMissing.length > 0
)) {
  console.error('学习内容质量门禁失败：存在重复、结构缺失、内容薄弱、阻断级标题问题或来源未完成核验。');
  process.exit(1);
}
