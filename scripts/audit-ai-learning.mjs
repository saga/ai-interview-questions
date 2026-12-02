#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const knowledgeDir = resolve(root, 'src/data/knowledge');
const articleDirs = [
  resolve(root, 'src/content/courses/ai/articles'),
  resolve(root, 'src/content/courses/ai-inference/articles'),
];
const errors = [];
const nodes = [];
const articlePaths = new Map();

function fail(where, message) {
  errors.push(`[${where}] ${message}`);
}

function isAiNode(node) {
  const courseId = node.courseId ?? (node.area === 'data-platform' ? 'snowflake' : 'ai');
  return courseId === 'ai';
}

function getArticlePath(id) {
  const candidates = articleDirs.map((dir) => resolve(dir, `${id}.md`));
  return candidates.find((path) => existsSync(path));
}

for (const file of readdirSync(knowledgeDir).filter((name) => name.endsWith('.json')).sort()) {
  const path = resolve(knowledgeDir, file);
  let data;
  try {
    data = JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    fail(file, `Knowledge JSON 无法解析：${error.message}`);
    continue;
  }
  if (!Array.isArray(data)) continue;
  for (const node of data.filter(isAiNode)) nodes.push({ ...node, sourceFile: file });
}

const nodeIds = new Set();
for (const node of nodes) {
  if (!node.id || typeof node.id !== 'string') {
    fail(node.sourceFile, 'KnowledgeNode 缺少字符串 ID');
    continue;
  }
  if (nodeIds.has(node.id)) fail(node.id, 'AI KnowledgeNode ID 重复');
  nodeIds.add(node.id);

  const path = getArticlePath(node.id);
  if (!path) {
    fail(node.id, `缺少独立文章：src/content/courses/ai/articles/${node.id}.md`);
    continue;
  }
  articlePaths.set(path, node.id);

  const markdown = readFileSync(path, 'utf8');
  if (markdown.trim().length < 900) fail(node.id, `正文过短（${markdown.length} 字符），需要补充机制、例子和工程边界`);
  if (!/^# .+$/m.test(markdown)) fail(node.id, '缺少 H1 标题');
  if (!/^## 自测\\s*$/m.test(markdown)) fail(node.id, '缺少自测章节');
  if (!/^## 参考资料\\s*$/m.test(markdown)) fail(node.id, '缺少参考资料章节');

  const selfTestHeading = /^## 自测\\s*$/m.exec(markdown);
  const selfTest = selfTestHeading
    ? markdown.slice(selfTestHeading.index + selfTestHeading[0].length).split(/^## /m)[0]
    : '';
  const questions = [...selfTest.matchAll(/^\\s*\\d+[.、．)]\\s+/gm)];
  if (questions.length < 2) fail(node.id, `自测少于两题（${questions.length}）`);

  const referenceHeading = /^## 参考资料\\s*$/m.exec(markdown);
  const referenceSection = referenceHeading
    ? markdown.slice(referenceHeading.index + referenceHeading[0].length).split(/^## /m)[0]
    : '';
  const refs = [...referenceSection.matchAll(/^\\s*[-*]\\s+\\[([^\\]]+)\\]\\((https?:\\/\\/[^)]+)\\)/gm)];
  if (refs.length < 2) fail(node.id, `有效参考资料少于两条（${refs.length}）`);
  if (/XXXXX|TODO|待补充|待核验/i.test(referenceSection)) fail(node.id, '参考资料包含未完成占位符');
  if (/lorem ipsum|placeholder/i.test(markdown)) fail(node.id, '正文包含占位文本');
  const urls = refs.map((match) => match[2].replace(/\\/+$/, ''));
  if (new Set(urls).size !== urls.length) fail(node.id, '参考资料 URL 重复');
}

const actualArticles = new Set();
for (const dir of articleDirs) {
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.md'))) {
    actualArticles.add(resolve(dir, file));
  }
}
for (const path of actualArticles) {
  if (!articlePaths.has(path)) fail(path.replace(root + '/', ''), '文章没有对应的 AI KnowledgeNode，属于孤立文章');
}

const courseManifestPath = resolve(root, 'src/content/courses/ai/index.json');
if (!existsSync(courseManifestPath)) {
  fail('src/content/courses/ai/index.json', '缺少 AI 学习课程元数据');
} else {
  const manifest = JSON.parse(readFileSync(courseManifestPath, 'utf8'));
  if (manifest.binding !== 'one-article-per-knowledge-node') fail('AI course manifest', '文章绑定策略不是一对一');
}

if (errors.length) {
  console.error(`AI learning audit failed: ${errors.length} issue(s)`);
  for (const error of errors) console.error('- ' + error);
  process.exit(1);
}
console.log(`AI learning audit passed: ${nodes.length} KnowledgeNodes, ${articlePaths.size} one-to-one articles, ${actualArticles.size} Markdown files.`);
