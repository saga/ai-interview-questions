#!/usr/bin/env node
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const knowledgeRoot = resolve(root, 'src/data/knowledge');
const articleRoots = [
  'src/content/courses/ai/articles',
  'src/content/courses/ai-inference/articles',
];
const EXPECTED_AI_NODE_COUNT = 237;
const errors = [];
const nodes = [];
const nodeIds = new Set();

function fail(id, path, message) {
  errors.push({ id, path, message });
}

function readSections(markdown) {
  const sections = new Map();
  let current = null;
  for (const line of markdown.split('\n')) {
    const heading = line.match(/^##\s+(.+?)\s*$/);
    if (heading) {
      current = heading[1].trim();
      sections.set(current, []);
    } else if (current) {
      sections.get(current).push(line);
    }
  }
  return new Map([...sections].map(([name, lines]) => [name, lines.join('\n').trim()]));
}

const knowledgeFiles = readdirSync(knowledgeRoot).filter((name) => name.endsWith('.json')).sort();
for (const file of knowledgeFiles) {
  const path = resolve(knowledgeRoot, file);
  const records = JSON.parse(readFileSync(path, 'utf8'));
  if (!Array.isArray(records)) {
    fail(file, path, 'Knowledge 文件必须是数组');
    continue;
  }
  for (const node of records) {
    const courseId = node.courseId ?? (node.area === 'data-platform' ? 'snowflake' : 'ai');
    if (courseId !== 'ai') continue;
    if (!node.id || !node.name) {
      fail(file, path, 'AI KnowledgeNode 缺少 id 或 name');
      continue;
    }
    if (nodeIds.has(node.id)) {
      fail(node.id, path, 'AI KnowledgeNode ID 重复');
      continue;
    }
    nodeIds.add(node.id);
    nodes.push(node);
  }
}

const mappedFiles = new Set();
const articleStats = { total: 0, references: 0, examples: 0, editorialTitles: 0 };
for (const node of nodes) {
  const candidates = articleRoots
    .map((directory) => directory + '/' + node.id + '.md')
    .filter((path) => existsSync(resolve(root, path)));

  if (candidates.length !== 1) {
    fail(
      node.id,
      candidates.join(', ') || articleRoots.join(', '),
      candidates.length === 0
        ? 'KnowledgeNode 没有对应的独立 Markdown 文章'
        : 'KnowledgeNode 被多篇文章重复绑定',
    );
    continue;
  }

  const path = candidates[0];
  mappedFiles.add(path);
  const markdown = readFileSync(resolve(root, path), 'utf8').trim();
  articleStats.total += 1;

  if (markdown.length < 900) {
    fail(node.id, path, '文章正文少于 900 字符，内容不足以支撑独立学习');
  }
  const h1 = markdown.match(/^#\s+(.+?)\s*$/m);
  if (!h1) {
    fail(node.id, path, '文章缺少一级标题');
  } else if (h1[1].trim() !== node.name.trim()) {
    // H1 can be an editorial title; the UI title remains the bound KnowledgeNode name.
    articleStats.editorialTitles += 1;
  }

  const sections = readSections(markdown);
  const bodySections = [...sections.keys()].filter((name) => name !== '自测' && name !== '参考资料');
  if (bodySections.length < 2) {
    fail(node.id, path, '正文至少需要两个主题章节，不能只有定义和结论');
  }

  const testSection = sections.get('自测') ?? '';
  const testQuestions = [...testSection.matchAll(/^\s*\d+[.、．)]\s+/gm)].length;
  if (!testSection || testQuestions < 2) {
    fail(node.id, path, '自测章节至少需要两道与正文相关的问题');
  }

  const referenceSection = sections.get('参考资料') ?? '';
  const references = [...referenceSection.matchAll(/^\s*[-*]\s+\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/gm)];
  if (references.length === 0) {
    fail(node.id, path, '参考资料章节至少需要一个 HTTPS 来源');
  } else {
    articleStats.references += references.length;
  }

  const hasInlineExample = /(例如|比如|假设|举个例子|举例|以.{1,16}为例|场景|实际.{0,8}中|工程上)/.test(markdown);
  const hasSubstantiveExampleSection = [...sections.entries()].some(([name, body]) =>
    /(示例|例子|排查)/.test(name) && body.replace(/\s/g, '').length >= 80,
  );
  if (!hasInlineExample && !hasSubstantiveExampleSection) {
    fail(node.id, path, '文章缺少明确例子或工程场景');
  } else {
    articleStats.examples += 1;
  }

  if (/\b(TODO|TBD|Lorem ipsum|待补充|待完善)\b/i.test(markdown)) {
    fail(node.id, path, '文章包含未完成占位内容');
  }
}

let orphanedCount = 0;
for (const directory of articleRoots) {
  const absolute = resolve(root, directory);
  for (const file of readdirSync(absolute).filter((name) => name.endsWith('.md'))) {
    const path = directory + '/' + file;
    if (!mappedFiles.has(path)) {
      orphanedCount += 1;
      fail(file.replace(/\.md$/, ''), path, '文章文件没有绑定到任何 AI KnowledgeNode');
    }
  }
}

if (nodes.length !== EXPECTED_AI_NODE_COUNT) {
  fail(
    'ai-course',
    'src/data/knowledge',
    'AI KnowledgeNode 数量应为 ' + EXPECTED_AI_NODE_COUNT + '，实际为 ' + nodes.length,
  );
}
if (articleStats.total !== EXPECTED_AI_NODE_COUNT) {
  fail(
    'ai-course',
    articleRoots.join(', '),
    'AI 独立文章数量应为 ' + EXPECTED_AI_NODE_COUNT + '，实际为 ' + articleStats.total,
  );
}

console.log(
  'AI 学习内容审计：' +
  nodes.length + ' 个 KnowledgeNode，' +
  articleStats.total + ' 篇独立文章，' +
  articleStats.references + ' 条参考链接，' +
  articleStats.examples + ' 篇包含明确例子/场景，' +
  articleStats.editorialTitles + ' 篇使用编辑性 H1 标题，' +
  orphanedCount + ' 篇未绑定文章。',
);

if (errors.length > 0) {
  console.error('AI 学习内容审计失败：');
  for (const error of errors) {
    console.error(' - [' + error.id + '] ' + error.path + ': ' + error.message);
  }
  process.exit(1);
}

