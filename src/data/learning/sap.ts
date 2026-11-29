import manifest from '../../content/courses/sap/index.json';
import integratedManifest from '../../content/courses/sap/integrated/index.json';
import { knowledgeNodes } from '../knowledgeMap';
import type { IntegratedLearningTutorial, KnowledgeLearningPack, LearningArticle, LearningReference, LearningArticleLevel } from './snowflake';

interface ArticleManifestEntry extends Omit<LearningArticle, 'content'> {
  knowledgeId: string;
  file: string;
  topic: string;
  priority: string;
  summary: string;
  references: LearningReference[];
}
interface LearningManifest {
  schemaVersion: number;
  binding: 'one-article-per-knowledge-node';
  overview: { introduction: string; audience: string; objectives: string[]; roadmap: string[]; notes: string };
  nodes: ArticleManifestEntry[];
}
interface IntegratedManifestEntry extends Omit<IntegratedLearningTutorial, 'content'> { file: string; }
interface IntegratedManifest {
  schemaVersion: number;
  kind: 'integrated-engineering-tutorials';
  description: string;
  count: number;
  tutorials: IntegratedManifestEntry[];
}

const typedManifest = manifest as LearningManifest;
if (typedManifest.schemaVersion !== 2 || typedManifest.binding !== 'one-article-per-knowledge-node') {
  throw new Error('SAP 教材索引版本或一对一绑定声明无效');
}
const courseNodes = knowledgeNodes.filter(node => node.courseId === 'sap-it-service-consultant');
if (courseNodes.length !== 59) throw new Error(`SAP KnowledgeNode 数量应为 59，实际为 ${courseNodes.length}`);
const articleModules = import.meta.glob('../../content/courses/sap/articles/*.md', {
  eager: true, query: '?raw', import: 'default',
}) as Record<string, string>;
const nodeById = new Map(courseNodes.map(node => [node.id, node]));
const manifestByNodeId = new Map(typedManifest.nodes.map(entry => [entry.knowledgeId, entry]));
if (manifestByNodeId.size !== 59 || typedManifest.nodes.length !== 59) {
  throw new Error('SAP 教材索引必须恰好包含 59 个唯一知识点');
}
export const SAP_LEARNING_OVERVIEW = typedManifest.overview;
export const SAP_LEARNING_ARTICLES: LearningArticle[] = typedManifest.nodes.map(entry => {
  if (entry.id !== entry.nodeId || entry.id !== entry.knowledgeId) {
    throw new Error(`SAP 教程必须与 KnowledgeNode 一对一绑定：${entry.id}`);
  }
  const node = nodeById.get(entry.knowledgeId);
  if (!node || entry.title !== node.name || entry.topic !== node.topic) {
    throw new Error(`SAP 教程标题、主题或知识点绑定不一致：${entry.knowledgeId}`);
  }
  const key = `../../content/courses/sap/articles/${entry.file}`;
  const content = articleModules[key];
  if (typeof content !== 'string' || content.length < 900) {
    throw new Error(`SAP 教程缺失或正文过短：${entry.file}`);
  }
  return {
    id: entry.id, nodeId: entry.nodeId, title: entry.title,
    kind: entry.kind, level: entry.level, estimatedMinutes: entry.estimatedMinutes, content,
  };
});
const articleByNodeId = new Map(SAP_LEARNING_ARTICLES.map(article => [article.nodeId, article]));
if (articleByNodeId.size !== 59) throw new Error('SAP 主教程存在重复知识点绑定');
export const SAP_LEARNING_CONTENT: KnowledgeLearningPack[] = courseNodes.map(node => {
  const entry = manifestByNodeId.get(node.id);
  const article = articleByNodeId.get(node.id);
  if (!entry || !article || article.id !== node.id) {
    throw new Error(`SAP KnowledgeNode 缺少唯一主教程：${node.id}`);
  }
  return { nodeId: node.id, articles: [article], references: entry.references };
});

const typedIntegrated = integratedManifest as IntegratedManifest;
if (typedIntegrated.schemaVersion !== 1 || typedIntegrated.kind !== 'integrated-engineering-tutorials' ||
    typedIntegrated.count !== 5 || typedIntegrated.tutorials.length !== 5) {
  throw new Error('SAP 综合教程索引必须包含 5 篇教程');
}
const integratedModules = import.meta.glob('../../content/courses/sap/integrated/*.md', {
  eager: true, query: '?raw', import: 'default',
}) as Record<string, string>;
const knownIds = new Set(courseNodes.map(node => node.id));
const integratedIds = new Set(typedIntegrated.tutorials.map(item => item.id));
if (integratedIds.size !== 5) throw new Error('SAP 综合教程 ID 重复');
export const SAP_INTEGRATED_TUTORIALS: IntegratedLearningTutorial[] =
  typedIntegrated.tutorials.map(entry => {
    if (!entry.id.startsWith('integrated-sap-') || !entry.title || !entry.description ||
        entry.linkedKnowledgeNodeIds.length === 0 ||
        new Set(entry.linkedKnowledgeNodeIds).size !== entry.linkedKnowledgeNodeIds.length ||
        entry.linkedKnowledgeNodeIds.some(id => !knownIds.has(id))) {
      throw new Error(`SAP 综合教程元数据或关联知识点无效：${entry.id}`);
    }
    const key = `../../content/courses/sap/integrated/${entry.file}`;
    const content = integratedModules[key];
    if (typeof content !== 'string' || content.length < 1200) {
      throw new Error(`SAP 综合教程正文缺失或过短：${entry.file}`);
    }
    if (!entry.references.length || entry.references.some(reference => !reference.url.startsWith('https://'))) {
      throw new Error(`SAP 综合教程参考资料无效：${entry.id}`);
    }
    return { ...entry, content };
  });
