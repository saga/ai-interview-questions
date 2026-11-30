import { describe, expect, it } from 'vitest';
import type { KnowledgeNode } from '../schemas/knowledge';
import { emptyProfile } from './learner';
import { buildLearningMapReport } from './learningMap';

function node(input: Partial<KnowledgeNode> & Pick<KnowledgeNode, 'id' | 'name' | 'topic' | 'area'>): KnowledgeNode {
  return {
    id: input.id,
    name: input.name,
    area: input.area,
    topic: input.topic,
    priority: input.priority ?? 'P1',
    summary: input.summary ?? input.name,
    required: [],
    misconceptions: [],
    angles: ['scenario'],
    ...(input.courseId ? { courseId: input.courseId } : {}),
  };
}

function addStat(profile: ReturnType<typeof emptyProfile>, topic: string, mastery: number, avgScore = 70, attempts = 2) {
  profile.topicStats[topic] = {
    attempts,
    avgScore,
    lastScore: avgScore,
    trend: 'flat',
    mastery,
    practiceSessions: attempts > 1 ? 2 : 1,
    commonWeaknesses: [],
    lastSeen: 1,
  };
}

describe('learning map progress projection', () => {
  it('同一个 topic 下的多个知识点只计为一个学习主题', () => {
    const nodes = [
      node({ id: 'agent-fundamentals', name: 'Agent 基础', area: 'agent-engineering', topic: 'agent-fundamentals', priority: 'P0' }),
      node({ id: 'agent-loop', name: 'Agent 执行循环', area: 'agent-engineering', topic: 'agent-fundamentals', priority: 'P0' }),
      node({ id: 'agent-planning', name: 'Agent 规划', area: 'agent-engineering', topic: 'planning' }),
    ];
    const profile = emptyProfile();
    addStat(profile, 'agent-fundamentals', 0.8, 82);
    profile.knowledgeStats = {
      'agent-fundamentals': { attempts: 3, practiceSessions: 2, avgScore: 88, lastScore: 90, mastery: 0.82, positiveEvidence: 3, negativeEvidence: 0, trend: 'improving', scoreWeightTotal: 3, lastSeenAt: 100 },
      'agent-loop': { attempts: 2, practiceSessions: 2, avgScore: 45, lastScore: 40, mastery: 0.4, positiveEvidence: 0, negativeEvidence: 2, trend: 'declining', scoreWeightTotal: 2, lastSeenAt: 100 },
    };

    const report = buildLearningMapReport('ai', profile, nodes);
    const branch = report.branches.find((item) => item.id === 'agent-engineering');

    expect(report.totalTopics).toBe(2);
    expect(report.totalConcepts).toBe(3);
    expect(report.attemptedTopics).toBe(1);
    expect(report.masteredTopics).toBe(1);
    expect(branch?.totalTopics).toBe(2);
    expect(branch?.topics.find((item) => item.id === 'agent-fundamentals')).toMatchObject({
      conceptCount: 2,
      status: 'mastered',
      attempts: 2,
      assessedConcepts: 2,
      masteredConcepts: 1,
    });
    const conceptStatuses = Object.fromEntries(
      report.branches.flatMap((item) => item.topics.flatMap((topic) => topic.concepts.map((concept) => [concept.id, concept.status]))),
    );
    expect(conceptStatuses).toMatchObject({ 'agent-fundamentals': 'mastered', 'agent-loop': 'weak' });
  });

});
