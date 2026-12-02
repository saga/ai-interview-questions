import { knowledgeNodes } from '../knowledgeMap';
import type {
  KnowledgeLearningPack,
  LearningArticle,
  LearningArticleLevel,
  LearningReference,
  LearningReferenceKind,
} from './snowflake';

type AiLearningNode = {
  id: string;
  name: string;
  summary?: string;
  priority?: string;
};

const EXPECTED_AI_NODE_COUNT = 228;

const aiArticleModules = import.meta.glob('../../content/courses/ai/articles/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const inferenceArticleModules = import.meta.glob('../../content/courses/ai-inference/articles/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

function articleModuleForNode(nodeId: string): { path: string; content: string } {
  const primaryPath = '../../content/courses/ai/articles/' + nodeId + '.md';
  const inferencePath = '../../content/courses/ai-inference/articles/' + nodeId + '.md';
  const primary = aiArticleModules[primaryPath];
  const inference = inferenceArticleModules[inferencePath];

  if (primary && inference) {
    throw new Error('AI KnowledgeNode 同时绑定了两篇主教程：' + nodeId);
  }
  const content = primary ?? inference;
  if (!content) {
    throw new Error('AI KnowledgeNode 缺少独立学习文章：' + nodeId);
  }
  return { path: primary ? primaryPath : inferencePath, content };
}

function parseReferences(nodeId: string, markdown: string): LearningReference[] {
  const heading = /^##\s+参考资料\s*$/m.exec(markdown);
  if (!heading) {
    throw new Error('AI 学习文章缺少“参考资料”章节：' + nodeId);
  }

  const start = heading.index + heading[0].length;
  const remaining = markdown.slice(start);
  const nextHeading = remaining.search(/^##\s+/m);
  const section = nextHeading < 0 ? remaining : remaining.slice(0, nextHeading);
  const matches = [...section.matchAll(/^\s*[-*]\s+\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/gm)];

  const references = matches.map((match, index): LearningReference => {
    const url = match[2].trim();
    let publisher = url;
    try {
      publisher = new URL(url).hostname.replace(/^www\./, '');
    } catch {
      // Retain the original URL as provenance if URL parsing fails.
    }

    const type: LearningReferenceKind = url.includes('arxiv.org')
      ? 'paper'
      : url.includes('github.com')
        ? 'engineering'
        : 'official';

    return {
      id: nodeId + '-ref-' + (index + 1),
      type,
      title: match[1].trim(),
      url,
      publisher,
      relevance: '与本文讨论的原理、算法或工程实践直接相关。',
      verifiedAt: '2026-12-02',
    };
  });

  if (references.length === 0) {
    throw new Error('AI 学习文章没有可解析的 HTTPS 参考链接：' + nodeId);
  }
  return references;
}

function estimateReadingMinutes(markdown: string): number {
  const readableText = markdown
    .replace(/(?:~~~|\x60{3})[\s\S]*?(?:~~~|\x60{3})/g, ' ')
    .replace(/\s/g, '');
  return Math.max(5, Math.ceil(readableText.length / 450));
}

function levelForNode(node: AiLearningNode): LearningArticleLevel {
  if (node.priority === 'P0' || node.priority === 'high') return 'foundation';
  if (node.priority === 'P2' || node.priority === 'low') return 'advanced';
  return 'intermediate';
}

function createLearningPack(node: AiLearningNode): KnowledgeLearningPack {
  const { content } = articleModuleForNode(node.id);
  if (content.trim().length < 900 || !/^#\s+\S/m.test(content)) {
    throw new Error('AI 学习文章正文缺失、标题缺失或内容过短：' + node.id);
  }

  const references = parseReferences(node.id, content);
  const article: LearningArticle = {
    id: node.id + '-article',
    nodeId: node.id,
    title: node.name,
    kind: 'core',
    level: levelForNode(node),
    estimatedMinutes: estimateReadingMinutes(content),
    content,
  };

  return { nodeId: node.id, articles: [article], references };
}

const aiNodes = knowledgeNodes.filter((node) =>
  (node.courseId ?? (node.area === 'data-platform' ? 'snowflake' : 'ai')) === 'ai',
);

if (aiNodes.length !== EXPECTED_AI_NODE_COUNT) {
  throw new Error(
    'AI 学习体系应包含 ' + EXPECTED_AI_NODE_COUNT + ' 个 KnowledgeNode，实际为 ' + aiNodes.length,
  );
}

const aiNodeIds = new Set(aiNodes.map((node) => node.id));
if (aiNodeIds.size !== aiNodes.length) {
  throw new Error('AI KnowledgeNode 存在重复 ID');
}

const mappedArticlePaths = new Set<string>();
const learningContentByNodeId = new Map<string, KnowledgeLearningPack>();
for (const node of aiNodes) {
  const module = articleModuleForNode(node.id);
  if (mappedArticlePaths.has(module.path)) {
    throw new Error('同一篇 AI 学习文章被多个 KnowledgeNode 复用：' + module.path);
  }
  mappedArticlePaths.add(module.path);
  learningContentByNodeId.set(node.id, createLearningPack(node));
}

const allArticlePaths = [
  ...Object.keys(aiArticleModules),
  ...Object.keys(inferenceArticleModules),
];
const orphanedArticles = allArticlePaths.filter((path) => !mappedArticlePaths.has(path));
if (orphanedArticles.length > 0) {
  throw new Error('存在未绑定 KnowledgeNode 的 AI 学习文章：' + orphanedArticles.join(', '));
}

export const AI_LEARNING_ARTICLE_COUNT = allArticlePaths.length;
if (AI_LEARNING_ARTICLE_COUNT !== EXPECTED_AI_NODE_COUNT) {
  throw new Error(
    'AI 教程文件数应为 ' + EXPECTED_AI_NODE_COUNT + '，实际为 ' + AI_LEARNING_ARTICLE_COUNT,
  );
}

export const AI_LEARNING_OVERVIEW = {
  introduction:
    'AI 学习体系按 228 个知识点组织。每个知识点都有独立文章，从基本原理讲到工程实现、适用边界和常见失败方式；题目用于检验理解，不代替教程。',
  audience:
    '面向有编程和系统设计经验、希望系统掌握机器学习、LLM、Agent、检索、训练、推理部署与 AI 系统工程的工程师和架构师。',
  objectives: [
    '理解机器学习、深度学习和 Transformer 的核心机制，能够解释公式背后的计算过程。',
    '理解训练数据、预训练、微调、偏好优化、蒸馏和分布式训练的成本与边界。',
    '掌握 Embedding、传统 IR、向量检索、RAG、重排和 GraphRAG 的完整链路。',
    '理解 Agent 的执行循环、记忆、工具、规划、多 Agent 协作、状态持久化与安全控制。',
    '能够估算推理资源，理解 KV Cache、调度、量化、并行通信和生产 SLO。',
    '建立模型评估、事实核验、隐私、安全治理和持续回归测试的方法。',
  ],
  roadmap: [
    '从张量、自动微分和线性模型开始，学习 MLP、参数初始化、梯度流、小批量优化和学习率调度。',
    '学习 CNN 的卷积、通道、池化与经典架构，再进入 RNN、LSTM、Seq2Seq、注意力和 BERT。',
    '学习目标检测、锚框、多尺度特征、语义分割，以及 GPU 显存和多卡数据并行。',
    '学习训练数据、预训练、SFT、偏好优化、蒸馏和模型压缩。',
    '学习信息检索、Embedding、向量数据库、混合检索、查询改写、RAG、重排和搜索评估。',
    '学习 Agent 执行循环、Runtime、浏览器自动化、工具调用、沙箱、记忆、上下文工程、多 Agent 和 RSI。',
    '最后学习 MLOps 交付、模型监控与发布、推理服务、集群通信、系统设计和安全评估。',
  ],
  notes:
    '228 个 KnowledgeNode 对应 228 篇独立主教程。每篇文章有自己的 URL、阅读进度、自测和参考资料。vLLM/SGLang 的 10 篇引擎专题保留在独立推理课程目录中，但仍属于 AI 学习轨道。',
};

export function getAiLearningContent(nodes: readonly AiLearningNode[]): KnowledgeLearningPack[] {
  return nodes.map((node) => {
    const pack = learningContentByNodeId.get(node.id);
    if (!pack) {
      throw new Error('当前 AI 学习页面请求了未注册的 KnowledgeNode：' + node.id);
    }
    return pack;
  });
}
