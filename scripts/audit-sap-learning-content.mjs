#!/usr/bin/env node
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const courseRoot = 'src/content/courses/sap/';
const articleRoot = resolve(root, courseRoot, 'articles');
const integratedRoot = resolve(root, courseRoot, 'integrated');
const manifest = JSON.parse(readFileSync(resolve(root, courseRoot, 'index.json'), 'utf8'));
const integrated = JSON.parse(readFileSync(resolve(integratedRoot, 'index.json'), 'utf8'));
const knowledgeFiles = [
  'src/data/knowledge/sap-it-service-consultant.json',
  'src/data/knowledge/sap-apac-junior-practice.json',
  'src/data/knowledge/sap-tsm-technical-operations.json',
  'src/data/knowledge/sap-technology-consultant-coursera.json',
];
const nodes = knowledgeFiles.flatMap(path => JSON.parse(readFileSync(resolve(root, path), 'utf8')));
const nodeById = new Map(nodes.map(node => [node.id, node]));
const depthAuditPaths = [knowledgeFiles[0], knowledgeFiles[2]];
const depthAuditNodeIds = new Set(depthAuditPaths.flatMap(path => JSON.parse(readFileSync(resolve(root, path), 'utf8')).map(node => node.id)));
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const articleEntries = manifest.nodes ?? [];
check(manifest.schemaVersion === 2, 'SAP 教材索引 schemaVersion 必须为 2');
check(manifest.binding === 'one-article-per-knowledge-node', 'SAP 教材索引缺少一对一绑定声明');
check(nodes.length === 59 && nodeById.size === 59, `SAP KnowledgeNode 应为 59 个，当前为 ${nodes.length}`);
check(articleEntries.length === nodes.length, `SAP 主教程数量 ${articleEntries.length} 与 KnowledgeNode 数量 ${nodes.length} 不一致`);
check(new Set(articleEntries.map(entry => entry.knowledgeId)).size === articleEntries.length, 'SAP 教材索引存在重复 KnowledgeNode ID');
check(new Set(articleEntries.map(entry => entry.file)).size === articleEntries.length, 'SAP 教材索引存在重复文章文件名');

for (const entry of articleEntries) {
  const node = nodeById.get(entry.knowledgeId);
  check(Boolean(node), `${entry.id}: 引用了不存在的 KnowledgeNode`);
  if (node) {
    check(entry.id === node.id && entry.nodeId === node.id, `${entry.id}: id/nodeId 未与 KnowledgeNode 对齐`);
    check(entry.title === node.name && entry.topic === node.topic, `${entry.id}: 标题或 topic 与 KnowledgeNode 不一致`);
  }
  const path = resolve(articleRoot, entry.file);
  check(existsSync(path), `${entry.id}: 文章文件缺失 ${entry.file}`);
  if (!existsSync(path)) continue;
  const markdown = readFileSync(path, 'utf8');
  const heading = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim();
  check(heading === entry.title, `${entry.id}: Markdown 一级标题与索引标题不一致`);
  check(markdown.length >= (depthAuditNodeIds.has(entry.knowledgeId) ? 2000 : 900), `${entry.id}: 正文深度不足（${depthAuditNodeIds.has(entry.knowledgeId) ? '目标课程至少 2000' : '至少 900'} 字符，当前 ${markdown.length}）`);
  check([...markdown.matchAll(/^##\s+.+$/gm)].length >= 6, `${entry.id}: 至少需要 6 个二级章节`);
  const selfTest = markdown.split('## 自测')[1]?.split(/^##\s+/m)[0] ?? '';
  check((selfTest.match(/^\s*\d+[.、]\s+.+[？?]\s*$/gm) ?? []).length >= 2, `${entry.id}: 自测至少需要两道完整问题`);
  check((entry.references ?? []).length > 0, `${entry.id}: 缺少来源`);
  for (const ref of entry.references ?? []) {
    check(typeof ref.url === 'string' && ref.url.startsWith('https://'), `${entry.id}: 来源 URL 无效`);
    check(Boolean(ref.relevance && ref.relevance.length > 15), `${entry.id}: 来源缺少与本篇相关的说明`);
    check(markdown.includes(`](${ref.url})`), `${entry.id}: 正文参考资料未包含 ${ref.url}`);
  }
}
const articleFiles = readdirSync(articleRoot).filter(file => file.endsWith('.md'));
const mappedFiles = new Set(articleEntries.map(entry => entry.file));
for (const file of articleFiles) check(mappedFiles.has(file), `存在未映射到 KnowledgeNode 的文章：${file}`);
check(articleFiles.length === 59, `SAP articles 目录应有 59 篇 Markdown，实际为 ${articleFiles.length}`);

check(integrated.schemaVersion === 1 && integrated.kind === 'integrated-engineering-tutorials', 'SAP 综合教程索引版本或类型无效');
check(integrated.count === 8 && integrated.tutorials?.length === 8, 'SAP 综合教程必须为 8 篇');
check(new Set((integrated.tutorials ?? []).map(item => item.id)).size === 8, 'SAP 综合教程 ID 重复');
for (const item of integrated.tutorials ?? []) {
  const path = resolve(integratedRoot, item.file);
  check(existsSync(path), `${item.id}: 综合教程文件缺失`);
  if (!existsSync(path)) continue;
  const markdown = readFileSync(path, 'utf8');
  check(markdown.length >= 2000, `${item.id}: 综合教程正文深度不足 2000 字符`);
  check(markdown.includes('## 自测') && markdown.includes('## 关联知识点') && markdown.includes('## 参考资料'), `${item.id}: 缺少自测、关联知识点或参考资料`);
  check([...markdown.matchAll(/^##\\s+.+$/gm)].length >= 8, `${item.id}: 综合教程至少需要 8 个二级章节`);
  for (const nodeId of item.linkedKnowledgeNodeIds ?? []) check(nodeById.has(nodeId), `${item.id}: 关联了不存在的知识点 ${nodeId}`);
  for (const ref of item.references ?? []) check(markdown.includes(`](${ref.url})`), `${item.id}: 正文未包含来源 ${ref.url}`);
}
const integratedFiles = readdirSync(integratedRoot).filter(file => file.endsWith('.md'));
check(integratedFiles.length === 8, `SAP integrated 目录应有 8 篇 Markdown，实际为 ${integratedFiles.length}`);
for (const file of integratedFiles) check((integrated.tutorials ?? []).some(item => item.file === file), `综合教程未映射到索引：${file}`);

if (errors.length) {
  console.error(`SAP 学习内容审计失败：${errors.length} 个问题`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log('SAP 学习内容审计通过：59 篇节点教程、8 篇综合教程、知识点绑定和来源索引完整。');
