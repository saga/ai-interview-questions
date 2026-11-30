import manifest from '../../content/courses/snowflake/index.json';
import integratedManifest from '../../content/courses/snowflake/integrated/index.json';
import { knowledgeNodes } from '../knowledgeMap';

export type LearningArticleKind = 'core' | 'deep-dive' | 'case-study';
export type LearningArticleLevel = 'foundation' | 'intermediate' | 'advanced';
export type LearningReferenceKind = 'official' | 'paper' | 'standard' | 'engineering' | 'case' | 'book';

export interface LearningArticle {
  id: string;
  nodeId: string;
  title: string;
  kind: LearningArticleKind;
  level: LearningArticleLevel;
  estimatedMinutes: number;
  content: string;
}

export interface LearningReference {
  id: string;
  type: LearningReferenceKind;
  title: string;
  url: string;
  publisher: string;
  relevance: string;
  verifiedAt: string;
}

export interface KnowledgeLearningPack {
  nodeId: string;
  articles: LearningArticle[];
  references: LearningReference[];
}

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
  binding: 'one-or-more-articles-per-knowledge-node';
  overview: {
    introduction: string;
    audience: string;
    objectives: string[];
    roadmap: string[];
    notes: string;
  };
  articles: ArticleManifestEntry[];
}

const typedManifest = manifest as LearningManifest;
if (typedManifest.schemaVersion !== 3 || typedManifest.binding !== 'one-or-more-articles-per-knowledge-node') {
  throw new Error('课程教材索引版本或一对多绑定声明无效');
}

const markdownModules = import.meta.glob('../../content/courses/snowflake/articles/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

export const SNOWFLAKE_LEARNING_OVERVIEW = typedManifest.overview;

const courseNodes = knowledgeNodes.filter((node) =>
  node.courseId === 'snowflake' || (!node.courseId && node.area === 'data-platform'),
);
const nodeById = new Map(courseNodes.map((node) => [node.id, node]));

export function groupLearningArticlesByNode(
  articles: LearningArticle[],
): Map<string, LearningArticle[]> {
  const grouped = new Map<string, LearningArticle[]>();
  for (const article of articles) {
    const current = grouped.get(article.nodeId) ?? [];
    current.push(article);
    grouped.set(article.nodeId, current);
  }
  return grouped;
}

const articleIds = new Set<string>();
const loadedArticles: LearningArticle[] = [];
const referencesByNodeId = new Map<string, LearningReference[]>();

for (const entry of typedManifest.articles) {
  if (articleIds.has(entry.id)) {
    throw new Error(`教材索引存在重复文章 ID：${entry.id}`);
  }
  articleIds.add(entry.id);
  if (entry.nodeId !== entry.knowledgeId) {
    throw new Error(`文章的 nodeId 与 knowledgeId 不一致：${entry.id}`);
  }
  const node = nodeById.get(entry.knowledgeId);
  if (!node) {
    throw new Error(`教程引用了不存在的 KnowledgeNode：${entry.knowledgeId}`);
  }
  if (entry.kind === 'core' && entry.title !== node.name) {
    throw new Error(`主教程标题与 KnowledgeNode 不一致：${entry.knowledgeId}`);
  }
  if (entry.topic !== node.topic) {
    throw new Error(`教程主题与 KnowledgeNode 不一致：${entry.knowledgeId}`);
  }
  const key = `../../content/courses/snowflake/articles/${entry.file}`;
  const content = markdownModules[key];
  if (typeof content !== 'string') {
    throw new Error(`课程文章未找到：${entry.file}`);
  }
  loadedArticles.push({
    id: entry.id,
    nodeId: entry.knowledgeId,
    title: entry.title,
    kind: entry.kind,
    level: entry.level,
    estimatedMinutes: entry.estimatedMinutes,
    content,
  });

  const nodeReferences = referencesByNodeId.get(node.id) ?? [];
  const knownReferenceIds = new Set(nodeReferences.map((reference) => reference.id));
  for (const reference of entry.references) {
    if (!knownReferenceIds.has(reference.id)) {
      nodeReferences.push(reference);
      knownReferenceIds.add(reference.id);
    }
  }
  referencesByNodeId.set(node.id, nodeReferences);
}

export const SNOWFLAKE_LEARNING_ARTICLES: LearningArticle[] = loadedArticles;
const articlesByNodeId = groupLearningArticlesByNode(loadedArticles);

for (const node of courseNodes) {
  if (!articlesByNodeId.has(node.id)) {
    throw new Error(`KnowledgeNode 缺少学习文章：${node.id}`);
  }
}

export const SNOWFLAKE_LEARNING_CONTENT: KnowledgeLearningPack[] = courseNodes.map((node) => ({
  nodeId: node.id,
  articles: articlesByNodeId.get(node.id) ?? [],
  references: referencesByNodeId.get(node.id) ?? [],
}));


export interface IntegratedLearningTutorial {
  id: string;
  title: string;
  description: string;
  level: LearningArticleLevel;
  estimatedMinutes: number;
  linkedKnowledgeNodeIds: string[];
  references: LearningReference[];
  content: string;
}

interface IntegratedTutorialManifestEntry extends Omit<IntegratedLearningTutorial, 'content'> {
  file: string;
}

interface IntegratedLearningManifest {
  schemaVersion: number;
  kind: 'integrated-engineering-tutorials';
  description: string;
  count: number;
  tutorials: IntegratedTutorialManifestEntry[];
}

const typedIntegratedManifest = integratedManifest as IntegratedLearningManifest;
if (typedIntegratedManifest.schemaVersion !== 1 || typedIntegratedManifest.kind !== 'integrated-engineering-tutorials') {
  throw new Error('综合工程教程索引版本无效');
}

const integratedMarkdownModules = import.meta.glob('../../content/courses/snowflake/integrated/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const integratedIds = new Set(typedIntegratedManifest.tutorials.map((tutorial) => tutorial.id));
if (integratedIds.size !== typedIntegratedManifest.tutorials.length ||
    typedIntegratedManifest.count !== typedIntegratedManifest.tutorials.length ||
    typedIntegratedManifest.tutorials.length !== 8) {
  throw new Error('综合工程教程数量或 ID 存在问题');
}

const knownKnowledgeNodeIds = new Set(courseNodes.map((node) => node.id));
export const SNOWFLAKE_INTEGRATED_TUTORIALS: IntegratedLearningTutorial[] =
  typedIntegratedManifest.tutorials.map((entry) => {
    if (!entry.id.startsWith('integrated-') || !entry.title || !entry.description ||
        entry.linkedKnowledgeNodeIds.length === 0 ||
        new Set(entry.linkedKnowledgeNodeIds).size !== entry.linkedKnowledgeNodeIds.length ||
        entry.linkedKnowledgeNodeIds.some((id) => !knownKnowledgeNodeIds.has(id))) {
      throw new Error(`综合教程元数据或关联知识点无效：${entry.id}`);
    }
    const key = `../../content/courses/snowflake/integrated/${entry.file}`;
    const content = integratedMarkdownModules[key];
    if (typeof content !== 'string' || content.length < 1200) {
      throw new Error(`综合工程教程内容缺失或过短：${entry.file}`);
    }
    if (entry.references.length === 0 || entry.references.some((reference) => !reference.url.startsWith('https://'))) {
      throw new Error(`综合工程教程参考资料无效：${entry.id}`);
    }
    return { ...entry, content };
  });
