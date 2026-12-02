import manifest from '../../content/courses/ai-inference/index.json';
import { knowledgeNodes } from '../knowledgeMap';
import type { KnowledgeLearningPack, LearningArticle, LearningReference } from './snowflake';
interface Entry extends Omit<LearningArticle, 'content'> { knowledgeId: string; file: string; topic: string; priority: string; summary: string; references: LearningReference[]; }
interface Manifest { schemaVersion: number; binding: 'one-or-more-articles-per-knowledge-node'; overview: { introduction: string; audience: string; objectives: string[]; roadmap: string[]; notes: string }; articles: Entry[]; }
const data = manifest as Manifest;
if (data.schemaVersion !== 3 || data.binding !== 'one-or-more-articles-per-knowledge-node') throw new Error('AI 推理教材索引版本或绑定声明无效');
const ids = new Set(data.articles.map(entry => entry.knowledgeId));
const courseNodes = knowledgeNodes.filter(node => ids.has(node.id));
const modules = import.meta.glob('../../content/courses/ai-inference/articles/*.md', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;
const seen = new Set<string>();
export const AI_INFERENCE_LEARNING_OVERVIEW = data.overview;
export const AI_INFERENCE_LEARNING_ARTICLES: LearningArticle[] = data.articles.map(entry => {
  if (seen.has(entry.id) || entry.id !== entry.nodeId || entry.id !== entry.knowledgeId) throw new Error('AI 推理教程 ID 重复或绑定错误：' + entry.id);
  seen.add(entry.id);
  const node = courseNodes.find(item => item.id === entry.knowledgeId);
  if (!node || node.name !== entry.title || node.topic !== entry.topic || node.priority !== entry.priority || node.summary !== entry.summary) throw new Error('AI 推理教程元数据与 KnowledgeNode 不一致：' + entry.knowledgeId);
  const content = modules['../../content/courses/ai-inference/articles/' + entry.file];
  if (typeof content !== 'string' || content.length < 1200) throw new Error('AI 推理教程缺失或过短：' + entry.file);
  if (!entry.references.length || entry.references.some(ref => !ref.url.startsWith('https://'))) throw new Error('AI 推理教程缺少有效来源：' + entry.id);
  return { id: entry.id, nodeId: entry.nodeId, title: entry.title, kind: entry.kind, level: entry.level, estimatedMinutes: entry.estimatedMinutes, content };
});
if (seen.size !== 10 || courseNodes.length !== 10) throw new Error('AI 推理专题必须有 10 个知识点和 10 篇教程');
export const AI_INFERENCE_LEARNING_CONTENT: KnowledgeLearningPack[] = courseNodes.map(node => ({ nodeId: node.id, articles: AI_INFERENCE_LEARNING_ARTICLES.filter(article => article.nodeId === node.id), references: data.articles.find(entry => entry.knowledgeId === node.id)?.references ?? [] }));
