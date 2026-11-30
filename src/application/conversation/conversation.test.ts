import { describe, expect, it, vi } from 'vitest';
import { askQuestion } from './questionCapability';
import { evaluateAnswer } from './evaluationCapability';
import { routeUserMessage, detectCommand } from './commandDetector';
import {
  initialConversationContext,
  questionContext,
  createConversationSession,
  loadConversationSession,
  saveConversationSession,
  clearConversationSession,
} from './conversationSession';
import { emptyProfile } from '../../domain/learner';
import type { QuestionBank } from '../../types';
import type { Question } from '../../schemas/question';

const question: Question = {
  id: 'conversation-q1',
  category: 'agent-engineering',
  topic: 'agent-fundamentals',
  tags: ['agent'],
  difficulty: 'medium',
  angle: 'mechanism',
  question: 'Agent 的执行循环如何处理工具结果？',
  explanation: '应说明观察、决策和工具执行的闭环。',
  misconceptions: [],
  formats: {
    choice: { type: 'single', options: ['A', 'B', 'C', 'D'], answer: [0] },
    open: { referenceAnswer: '说明观察、决策和工具执行的闭环。' },
  },
};

const bank: QuestionBank = { questions: [question] };

const baseDeps = { bank, profile: emptyProfile(), config: { providers: [], generateOpenQuestions: false } as any, provider: null };

describe('conversation capabilities', () => {
  it('从 canonical question bank 选择题目，并尊重排除列表', async () => {
    await expect(askQuestion(baseDeps, { excludeIds: ['conversation-q1'] })).resolves.toBeNull();
    const result = await askQuestion(baseDeps, { topic: 'agent-fundamentals', format: 'choice' });
    expect(result?.question.id).toBe('conversation-q1');
    expect(result?.format).toBe('choice');
  });

  it('选择题由共享 evaluation capability 确定性判分', async () => {
    const result = await evaluateAnswer(
      { question, format: 'choice' },
      [0],
      null,
    );
    expect(result?.overall).toBe(100);
  });

  it('provider 失败返回 null，不伪造 0 分', async () => {
    const openQuestion = { question, format: 'open' as const };
    const provider = {
      name: 'test',
      generateVariant: vi.fn(),
      challengeQuestion: vi.fn(),
      evaluateOpenAnswer: vi.fn(async () => { throw new Error('provider failed'); }),
    };
    await expect(evaluateAnswer(openQuestion, 'answer', provider as any)).resolves.toBeNull();
  });
});

describe('conversation command routing (ADR-064)', () => {
});


describe('conversation transcript persistence by learning track', () => {
  it('persists each course conversation independently and preserves the AI storage key', () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key, value); },
      removeItem: (key: string) => { store.delete(key); },
    };
    vi.stubGlobal('localStorage', storage as unknown as Storage);

    try {
      const aiSession = createConversationSession('ai-session');
      const snowflakeSession = createConversationSession('snowflake-session');
      const campusSession = createConversationSession('campus-session');

      saveConversationSession(aiSession);
      saveConversationSession(snowflakeSession, 'snowflake');
      saveConversationSession(campusSession, 'campus-employment');

      expect(loadConversationSession()?.id).toBe('ai-session');
      expect(loadConversationSession('snowflake')?.id).toBe('snowflake-session');
      expect(loadConversationSession('campus-employment')?.id).toBe('campus-session');

      clearConversationSession('campus-employment');
      expect(loadConversationSession('campus-employment')).toBeNull();
      expect(loadConversationSession('snowflake')?.id).toBe('snowflake-session');
      expect(loadConversationSession()?.id).toBe('ai-session');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
