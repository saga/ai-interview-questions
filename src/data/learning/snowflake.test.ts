import { describe, expect, it } from 'vitest';
import { knowledgeNodes } from '../knowledgeMap';
import {
  SNOWFLAKE_LEARNING_ARTICLES,
  groupLearningArticlesByNode,
  SNOWFLAKE_LEARNING_CONTENT,
  SNOWFLAKE_LEARNING_OVERVIEW,
  SNOWFLAKE_INTEGRATED_TUTORIALS,
} from './snowflake';

describe('Snowflake one-to-many course tutorials', () => {
  const courseNodes = knowledgeNodes.filter((node) =>
    node.courseId === 'snowflake' || (!node.courseId && node.area === 'data-platform'),
  );

  it('provides a course overview and an actionable learning path', () => {
    expect(SNOWFLAKE_LEARNING_OVERVIEW.introduction.length).toBeGreaterThan(50);
    expect(SNOWFLAKE_LEARNING_OVERVIEW.objectives.length).toBeGreaterThanOrEqual(4);
    expect(SNOWFLAKE_LEARNING_OVERVIEW.roadmap.length).toBeGreaterThanOrEqual(4);
  });

  it('provides at least one independent Markdown article for every KnowledgeNode', () => {
    expect(courseNodes).toHaveLength(294);
    expect(SNOWFLAKE_LEARNING_ARTICLES.length).toBeGreaterThanOrEqual(courseNodes.length);
    expect(SNOWFLAKE_LEARNING_CONTENT).toHaveLength(courseNodes.length);

    const nodeIds = new Set(courseNodes.map((node) => node.id));
    const articleIds = new Set(SNOWFLAKE_LEARNING_ARTICLES.map((article) => article.id));
    const articleNodeIds = new Set(SNOWFLAKE_LEARNING_ARTICLES.map((article) => article.nodeId));

    expect(articleIds.size).toBe(SNOWFLAKE_LEARNING_ARTICLES.length);
    expect([...articleNodeIds].sort()).toEqual([...nodeIds].sort());
    for (const node of courseNodes) {
      expect(SNOWFLAKE_LEARNING_ARTICLES.filter((article) => article.nodeId === node.id).length, node.id).toBeGreaterThanOrEqual(1);
    }
  });

  it('binds each article to an existing KnowledgeNode while keeping article IDs independent', () => {
    const nodeById = new Map(courseNodes.map((node) => [node.id, node]));
    const contentIssues: string[] = [];
    for (const article of SNOWFLAKE_LEARNING_ARTICLES) {
      expect(article.id.length).toBeGreaterThan(0);
      expect(nodeById.has(article.nodeId), article.nodeId).toBe(true);
      if (article.kind === 'core') expect(article.title).toBe(nodeById.get(article.nodeId)?.name);
      expect(article.content.length, article.id).toBeGreaterThan(900);
      expect(article.content).toMatch(/^#\s+\S/m);
      const headings = [...article.content.matchAll(/^#{2,3}\s+(.+?)\s*$/gm)]
        .map((match) => match[1].trim());
      expect(headings.length, article.id).toBeGreaterThanOrEqual(5);
      const opening = article.content.slice(0, 1000);
      const hasProblemDrivenOpening =
        headings.some((heading) => /本节要解决的问题|先|从.*说起|问题|为什么|判断|变差|失效|异常|不一致|下降|超时|重复|中断|漂移|故障|失控|错误/.test(heading))
        || /[？?]/.test(opening);
      if (!hasProblemDrivenOpening) contentIssues.push(`${article.id}: problem-led opening`);
      const visibleArticleText = article.content
        .replace(/~~~[\s\S]*?~~~/g, ' ')
        .replace(/\[[^\]]+\]\([^)]+\)/g, ' ');
      const hasBoundaryDiscussion =
        headings.some((heading) => /常见误区|限制|故障|取舍|失败|适用边界|风险/.test(heading))
        || /不能|不应|不会|否则|取决于|限制|失败|风险|边界|前提|需要先|必须先/.test(visibleArticleText);
      if (!hasBoundaryDiscussion) contentIssues.push(`${article.id}: boundary discussion`);
      const hasPracticeSection = headings.some((heading) =>
        /自测|练习|思考|回顾|演练|检查理解|实践任务|挑战|复习题|习题/.test(heading),
      );
      const numberedQuestions = article.content
        .split('\n')
        .filter((line) => /^\s*\d+[.、．]\s+/.test(line) && /[？?]/.test(line));
      if (!hasPracticeSection || numberedQuestions.length < 2) {
        contentIssues.push(`${article.id}: self-test section with at least two questions`);
      }
      const genericHeadings = new Set([
        '本节要解决的问题', '核心知识', '工程实施步骤', '场景分析',
        '常见误区', '完成标准', '自测', '参考资料',
      ]);
      const topicSpecificHeadings = headings.filter((heading) => !genericHeadings.has(heading));
      if (topicSpecificHeadings.length < 2) {
        contentIssues.push(`${article.id}: at least two topic-specific headings`);
      }
    }
    expect(contentIssues, 'Snowflake article content requirements').toEqual([]);
  });

  it('groups one or more articles in each KnowledgeNode learning pack', () => {
    const packByNode = new Map(SNOWFLAKE_LEARNING_CONTENT.map((pack) => [pack.nodeId, pack]));
    expect(packByNode.size).toBe(294);
    for (const node of courseNodes) {
      const pack = packByNode.get(node.id);
      expect(pack, node.id).toBeDefined();
      expect(pack?.articles.length).toBeGreaterThanOrEqual(1);
      expect(pack?.articles.every((article) => article.nodeId === node.id)).toBe(true);
      expect(pack?.references.length).toBeGreaterThan(0);
    }
  });

  it('supports multiple distinct articles for the same KnowledgeNode', () => {
    const grouped = groupLearningArticlesByNode([
      { id: 'node-a-core', nodeId: 'node-a', title: '主教程', kind: 'core', level: 'foundation', estimatedMinutes: 10, content: '主教程正文' },
      { id: 'node-a-case', nodeId: 'node-a', title: '实践案例', kind: 'case-study', level: 'intermediate', estimatedMinutes: 15, content: '案例正文' },
      { id: 'node-b-core', nodeId: 'node-b', title: '另一个知识点', kind: 'core', level: 'foundation', estimatedMinutes: 10, content: '正文' },
    ]);
    expect(grouped.get('node-a')?.map((article) => article.id)).toEqual(['node-a-core', 'node-a-case']);
    expect(grouped.get('node-b')).toHaveLength(1);
  });

  it('covers all nine curriculum topics', () => {
    const topics = new Set(courseNodes.map((node) => node.topic));
    for (const topic of [
      'snowflake', 'postgresql', 'data-architecture', 'data-engineering',
      'snowflake-lakehouse', 'snowflake-devops', 'snowflake-data-products',
      'snowflake-genai', 'snowflake-agent-ml',
    ]) expect(topics.has(topic)).toBe(true);
  });

  it('each tutorial has references with valid URLs', () => {
    for (const pack of SNOWFLAKE_LEARNING_CONTENT) {
      expect(pack.references.length).toBeGreaterThan(0);
      for (const reference of pack.references) {
        expect(reference.url).toMatch(/^https:\/\//);
        expect(reference.relevance.length).toBeGreaterThan(10);
      }
    }
  });
});


describe('Snowflake integrated engineering tutorials', () => {
  it('keeps eight end-to-end tutorials separate from node-linked articles', () => {
    expect(SNOWFLAKE_INTEGRATED_TUTORIALS).toHaveLength(8);
    expect(SNOWFLAKE_LEARNING_ARTICLES.length).toBeGreaterThanOrEqual(294);
    expect(SNOWFLAKE_LEARNING_CONTENT).toHaveLength(294);
    expect(new Set(SNOWFLAKE_INTEGRATED_TUTORIALS.map((tutorial) => tutorial.id)).size).toBe(8);

    const knownNodeIds = new Set(knowledgeNodes
      .filter((node) => node.courseId === 'snowflake' || (!node.courseId && node.area === 'data-platform'))
      .map((node) => node.id));

    for (const tutorial of SNOWFLAKE_INTEGRATED_TUTORIALS) {
      expect(tutorial.id).toMatch(/^integrated-/);
      expect(tutorial.content.length, tutorial.id).toBeGreaterThan(1200);
      const tutorialHeadings = [...tutorial.content.matchAll(/^##\s+(.+?)\s*$/gm)]
        .map((match) => match[1].trim());
      const genericTutorialHeadings = new Set([
        '场景与目标', '架构与数据流', '实施步骤', '关键取舍', '验收清单',
      ]);
      const topicHeadings = tutorialHeadings.filter((heading) => !genericTutorialHeadings.has(heading));
      expect(topicHeadings.length, tutorial.id).toBeGreaterThanOrEqual(5);
      expect(tutorialHeadings.some((heading) => /流程|链路|如何|怎样|从.*到|架构|数据从/.test(heading)), tutorial.id).toBe(true);
      const tutorialBody = tutorial.content.split('## 关联知识点')[0];
      expect(/取舍|选择|成本|边界|怎么选|区别|差异|平衡|复杂度|分别承担|责任|适用|不适合|代价|限制|比较|优劣/.test(tutorialBody), tutorial.id).toBe(true);
      expect(/验收|验证|检查|上线|恢复|证明|审计|测试|对账|监控/.test(tutorialBody), tutorial.id).toBe(true);
      expect(tutorial.content, tutorial.id).toContain('## 关联知识点');
      expect(tutorial.content, tutorial.id).toContain('## 参考资料');
      expect(tutorial.linkedKnowledgeNodeIds.length).toBeGreaterThan(0);
      expect(new Set(tutorial.linkedKnowledgeNodeIds).size).toBe(tutorial.linkedKnowledgeNodeIds.length);
      for (const nodeId of tutorial.linkedKnowledgeNodeIds) expect(knownNodeIds.has(nodeId), nodeId).toBe(true);
      expect(tutorial.references.length).toBeGreaterThan(0);
      for (const reference of tutorial.references) expect(reference.url.startsWith('https://')).toBe(true);
    }
  });
});
