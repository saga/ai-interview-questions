#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const manifestPath = 'src/content/courses/ai-inference/index.json';
const knowledgePath = 'src/data/knowledge/inference.json';
const questionsPath = 'src/data/questions/inference.json';
const manifest = JSON.parse(readFileSync(resolve(root, manifestPath), 'utf8'));
const knowledge = JSON.parse(readFileSync(resolve(root, knowledgePath), 'utf8'));
const questions = JSON.parse(readFileSync(resolve(root, questionsPath), 'utf8'));
const errors = [];
const ids = new Set();
const nodeIds = new Set(knowledge.map((node) => node.id));
const articleFiles = new Set();

function fail(where, message) {
  errors.push(`[${where}] ${message}`);
}
function canonicalUrl(value) {
  return value.trim().replace(/\/+$/, '');
}
function matches(text, regex) {
  return [...text.matchAll(regex)].length;
}

if (!Array.isArray(manifest.articles) || manifest.articles.length !== 10) {
  fail(manifestPath, `本批课程应有 10 篇独立教程，实际为 ${manifest.articles?.length ?? 0}`);
}
for (const article of manifest.articles ?? []) {
  if (ids.has(article.id)) fail(manifestPath, `重复文章 ID：${article.id}`);
  ids.add(article.id);
  if (article.nodeId !== article.knowledgeId || !nodeIds.has(article.knowledgeId)) {
    fail(article.id, '文章必须绑定一个存在的 KnowledgeNode，且 nodeId 与 knowledgeId 一致');
  }
  if (articleFiles.has(article.file)) fail(article.id, `文章文件重复：${article.file}`);
  articleFiles.add(article.file);
  const path = `src/content/courses/ai-inference/articles/${article.file}`;
  if (!existsSync(resolve(root, path))) {
    fail(article.id, `文章文件不存在：${path}`);
    continue;
  }
  const markdown = readFileSync(resolve(root, path), 'utf8');
  if (markdown.length < 1800) fail(article.id, `正文过短（${markdown.length} 字符），需要补足机制、实例和工程边界`);
  if (!markdown.startsWith(`# ${article.title}`)) fail(article.id, 'H1 标题与课程索引不一致');
  const selfTestHeading = /^## 自测\s*$/m.exec(markdown);
  const selfTest = selfTestHeading
    ? markdown.slice(selfTestHeading.index + selfTestHeading[0].length).split(/^## /m)[0]
    : '';
  if (matches(selfTest, /^\s*\d+[.、．)]\s+/gm) < 2) fail(article.id, '自测至少需要两道具体问题');
  if (!/^## 参考资料\s*$/m.test(markdown)) fail(article.id, '缺少参考资料章节');
  const bodyUrls = new Set([...markdown.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map((m) => canonicalUrl(m[1])));
  const sourceUrls = new Set((article.references ?? []).map((ref) => canonicalUrl(ref.url ?? '')));
  if (!sourceUrls.size || sourceUrls.size !== (article.references ?? []).length
    || sourceUrls.size !== bodyUrls.size
    || [...sourceUrls].some((url) => !bodyUrls.has(url))
    || [...bodyUrls].some((url) => !sourceUrls.has(url))) {
    fail(article.id, '正文参考资料链接必须与 manifest 来源清单一一对应');
  }
  if ((article.references ?? []).some((ref) => !ref.title || !ref.url || !ref.relevance || !ref.verifiedAt || ref.verifiedAt === '待核验')) {
    fail(article.id, '来源元数据缺少标题、链接、相关性说明或核验时间');
  }
  const readableBody = markdown.replace(/\[[^\]]+\]\([^)]+\)/g, '').trim();
  if (!/例如|假设|比如|以.+为例|某个|一条请求|一组请求/.test(readableBody)) {
    fail(article.id, '缺少可帮助读者理解机制的具体例子');
  }
}

for (const id of ids) {
  const linked = questions.filter((q) => q.knowledgeId === id && q.topic === id);
  if (linked.length < 2) fail(id, `每个知识点至少需要两道关联题，当前只有 ${linked.length} 道`);
  for (const q of linked) {
    if (!q.source?.materialId || !q.source?.section || !Array.isArray(q.source?.relatedMaterials) || !q.source.relatedMaterials.length) {
      fail(q.id, '题目缺少来源材料、章节或关联材料');
    }
    const choice = q.formats?.choice;
    if (!choice || !Array.isArray(choice.options) || !Array.isArray(choice.answer) || !Array.isArray(choice.misconceptionMap)) {
      fail(q.id, '选择题结构不完整');
      continue;
    }
    if (choice.answer.some((index) => !Number.isInteger(index) || index < 0 || index >= choice.options.length)) {
      fail(q.id, '答案索引越界');
    }
    if (choice.misconceptionMap.length !== choice.options.length) fail(q.id, 'misconceptionMap 长度与选项不一致');
    for (const index of choice.answer) {
      if (choice.misconceptionMap[index] !== null) fail(q.id, `正确选项 ${index} 不应映射为 misconception`);
    }
    if (!q.explanation || !q.formats?.open?.referenceAnswer) fail(q.id, '缺少答案解释或开放题参考答案');
  }
}
for (const node of knowledge) {
  if (ids.has(node.id) && !manifest.articles.some((article) => article.knowledgeId === node.id)) {
    fail(node.id, 'KnowledgeNode 没有对应独立教程');
  }
}
if (errors.length) {
  console.error('AI inference learning audit failed:');
  for (const error of errors) console.error('- ' + error);
  process.exit(1);
}
console.log(`AI inference learning audit passed: ${manifest.articles.length} lessons, ${manifest.articles.reduce((n, a) => n + questions.filter((q) => q.knowledgeId === a.knowledgeId && q.topic === a.knowledgeId).length, 0)} linked questions.`);
