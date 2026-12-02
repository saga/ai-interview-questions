import { AI_INFERENCE_LEARNING_CONTENT } from './ai-inference';
import { SNOWFLAKE_LEARNING_OVERVIEW } from './snowflake';

type AiLearningNode = {
  id: string;
  name: string;
  summary?: string;
  topic?: string;
  priority?: string;
};

type MarkdownModule = string;

const aiArticleModules = import.meta.glob('../../content/courses/ai/articles/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, MarkdownModule>;

const inferenceArticleModules = import.meta.glob('../../content/courses/ai-inference/articles/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, MarkdownModule>;

function markdownForNode(nodeId: string): string | undefined {
  const currentPath = `../../content/courses/ai/articles/${nodeId}.md`;
  const legacyPath = `../../content/courses/ai-inference/articles/${nodeId}.md`;
  return aiArticleModules[currentPath] ?? inferenceArticleModules[legacyPath];
}

function parseReferences(nodeId: string, markdown: string) {
  const heading = /^## 参考资料\\s*$/m.exec(markdown);
  if (!heading) return [];
  const section = markdown.slice(heading.index + heading[0].length).split(/^## /m)[0];
  const matches = [...section.matchAll(/^\\s*[-*]\\s+\\[([^\\]]+)\\]\\((https?:\\/\\/[^)]+)\\)/gm)];

  return matches.map((match, index) => {
    const url = match[2].trim();
    let publisher = '';
    try {
      publisher = new URL(url).hostname.replace(/^www\\./, '');
    } catch {
      publisher = url;
    }
    const type = url.includes('arxiv.org')
      ? 'paper'
      : url.includes('github.com')
        ? 'engineering'
        : 'official';
    return {
      id: `${nodeId}-ref-${index + 1}`,
      title: match[1].trim(),
      url,
      type,
      publisher,
      relevance: '与本文所讲的机制、算法或工程实践直接相关。',
      verifiedAt: '2026-12-02',
    };
  });
}

function estimateReadingMinutes(markdown: string): number {
  const compact = markdown.replace(/\\s/g, '');
  return Math.max(5, Math.ceil(compact.length / 450));
}

const packTemplate = AI_INFERENCE_LEARNING_CONTENT[0] as any;
const articleTemplate = packTemplate?.articles?.[0] ?? {};

function createLearningPack(node: AiLearningNode) {
  const markdown = markdownForNode(node.id);
  if (!markdown) {
    throw new Error(`AI Learning article is missing for KnowledgeNode: ${node.id} (${node.name})`);
  }

  const references = parseReferences(node.id, markdown);
  const title = node.name;
  const readingMinutes = estimateReadingMinutes(markdown);
  const articleId = `${node.id}-article`;
  const article = {
    ...articleTemplate,
    id: articleId,
    nodeId: node.id,
    title,
    summary: node.summary ?? node.name,
    kind: 'core',
    level: node.priority === 'high' ? 'advanced' : 'intermediate',
    estimatedMinutes: readingMinutes,
    readingMinutes,
    markdown,
    body: markdown,
    content: markdown,
    references,
  };

  return {
    ...packTemplate,
    nodeId: node.id,
    title,
    summary: node.summary ?? node.name,
    articles: [article],
  };
}

export const AI_LEARNING_OVERVIEW = {
  ...SNOWFLAKE_LEARNING_OVERVIEW,
  title: '人工智能工程学习体系',
  summary: '184 个知识点，184 篇独立文章。按知识点学习模型原理、检索、Agent、推理部署、系统工程和安全评估。',
} as typeof SNOWFLAKE_LEARNING_OVERVIEW;

export function getAiLearningContent(nodes: readonly AiLearningNode[]) {
  return nodes.map(createLearningPack);
}

export const AI_LEARNING_ARTICLE_COUNT = Object.keys(aiArticleModules).length
  + Object.keys(inferenceArticleModules).length;
