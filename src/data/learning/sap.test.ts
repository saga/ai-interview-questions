import { describe, expect, it } from 'vitest';
import { knowledgeNodes } from '../knowledgeMap';
import { SAP_INTEGRATED_TUTORIALS, SAP_LEARNING_ARTICLES, SAP_LEARNING_CONTENT, SAP_LEARNING_OVERVIEW } from './sap';

describe('SAP one-article-per-knowledge-node learning course', () => {
  const nodes = knowledgeNodes.filter(node => node.courseId === 'sap-it-service-consultant');

  it('provides a course outline and a complete 59-node curriculum', () => {
    expect(nodes).toHaveLength(59);
    expect(SAP_LEARNING_OVERVIEW.objectives.length).toBeGreaterThanOrEqual(5);
    expect(SAP_LEARNING_OVERVIEW.roadmap.length).toBeGreaterThanOrEqual(4);
    expect(SAP_LEARNING_ARTICLES).toHaveLength(59);
    expect(SAP_LEARNING_CONTENT).toHaveLength(59);
  });

  it('binds each Markdown lesson to exactly one KnowledgeNode', () => {
    const ids = new Set(nodes.map(node => node.id));
    const articleIds = new Set(SAP_LEARNING_ARTICLES.map(article => article.id));
    const articleNodeIds = new Set(SAP_LEARNING_ARTICLES.map(article => article.nodeId));
    expect(articleIds.size).toBe(59);
    expect(articleNodeIds.size).toBe(59);
    expect([...articleIds].sort()).toEqual([...ids].sort());
    expect([...articleNodeIds].sort()).toEqual([...ids].sort());
    for (const article of SAP_LEARNING_ARTICLES) {
      expect(article.content.length, article.id).toBeGreaterThan(900);
      expect(article.content).toMatch(/^#\\s+\\S/m);
      const headings = [...article.content.matchAll(/^##\\s+(.+?)\\s*$/gm)];
      expect(headings.length, article.id).toBeGreaterThanOrEqual(6);
      expect(article.content, article.id).toContain('## 自测');
      expect(article.content, article.id).toContain('## 参考资料');
      const questions = article.content.split('## 自测')[1]?.split('## 参考资料')[0] ?? '';
      expect(questions.split('\\n').filter(line => /^\\d+[.、]\\s+/.test(line))).toHaveLength(2);
    }
    const packByNode = new Map(SAP_LEARNING_CONTENT.map(pack => [pack.nodeId, pack]));
    for (const node of nodes) {
      expect(packByNode.get(node.id)?.articles).toHaveLength(1);
      expect(packByNode.get(node.id)?.articles[0].id).toBe(node.id);
      expect(packByNode.get(node.id)?.references.length).toBeGreaterThan(0);
    }
  });

  it('keeps five cross-topic tutorials separate from node articles', () => {
    expect(SAP_INTEGRATED_TUTORIALS).toHaveLength(5);
    expect(new Set(SAP_INTEGRATED_TUTORIALS.map(item => item.id)).size).toBe(5);
    for (const tutorial of SAP_INTEGRATED_TUTORIALS) {
      expect(tutorial.content.length, tutorial.id).toBeGreaterThan(1200);
      expect(tutorial.content).toContain('## 自测');
      expect(tutorial.content).toContain('## 关联知识点');
      expect(tutorial.content).toContain('## 参考资料');
      expect(tutorial.linkedKnowledgeNodeIds.length).toBeGreaterThan(0);
      for (const id of tutorial.linkedKnowledgeNodeIds) expect(nodes.some(node => node.id === id)).toBe(true);
    }
  });
});
