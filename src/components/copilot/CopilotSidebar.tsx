import {
  CloseOutlined,
  CommentOutlined,
  CopyOutlined,
  DislikeOutlined,
  LikeOutlined,
  ProductOutlined,
  ReloadOutlined,
  ScheduleOutlined,
} from '@ant-design/icons';
import { Bubble, Prompts, Sender, Think, ThoughtChain, Welcome } from '@ant-design/x';
import type { BubbleListProps } from '@ant-design/x';
import { XMarkdown } from '@ant-design/x-markdown';
import '@ant-design/x-markdown/themes/light.css';
import { Button, Flex, Space, Typography, message as antMessage } from 'antd';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';
import { buildModels, getModel, callCopilotSDKCompletion, callCodeBuddySDKCompletion } from '../../ai/pi';
import type { QuestionBank } from '../../types';
import type { LearningTrackId } from '../../data/learningTracks';
import { askQuestion } from '../../application/conversation/questionCapability';
import { evaluateAnswer as evaluateConversationAnswer } from '../../application/conversation/evaluationCapability';
import { routeUserMessage, parseChatAnswer } from '../../application/conversation/commandDetector';
import { conversationContextSchema, type ConversationContext } from '../../schemas/conversation';
import { chromeComplete } from '../../ai/chrome';
import { createLLMProvider, isConfigValid, isEntryValid } from '../../ai/provider';
import { recordErrorLog } from '../../storage/db';
import type { AIConfig } from '../../schemas/ai-config';
import type { InterviewSession, SessionQuestion } from '../../schemas/session';
import type { LearnerProfile } from '../../schemas/learner';
import type { Question } from '../../schemas/question';
import { emptyProfile } from '../../domain/learner';
import { describeEvaluationSummary } from '../../domain/evaluation';
import type { SessionRecord } from '../../schemas/learner';
import { runCopilotTurn, type AnswerContext } from '../../application/conversation/copilot';
import {
  createConversationSession,
  addQuestionToSession,
  addEvaluationToSession,
  toSessionRecord,
  loadConversationSession,
  saveConversationSession,
  clearConversationSession,
  shouldUpgradeToInterview,
  initialConversationContext,
  type ConversationSession,
} from '../../application/conversation/conversationSession';
import type { AgentInterviewState } from '../../hooks/useAgentInterview';
import {
  toAnswerContext,
  interviewRoutingContext,
  ASK_COPILOT_ABOUT_FEEDBACK,
  type ActiveInterviewContext,
} from '../../application/conversation/interviewContext';
import InterviewFeedbackCard from '../interview/InterviewFeedbackCard';

function logCopilotFailure(message: string, detail: Record<string, unknown>): void {
  console.error('[Copilot] 调用失败：', message, detail);
  void recordErrorLog('copilot', message, detail);
}
function fail(message: string, detail: Record<string, unknown>): never {
  logCopilotFailure(message, detail);
  throw new Error(message);
}
async function chatCopilot(
  config: AIConfig,
  system: string,
  history: { role: 'user' | 'assistant'; content: string }[],
  newContent: string,
): Promise<string> {
  const candidates = config.providers.filter((p) => p.enabled && isEntryValid(p) && (import.meta.env.DEV || (p.id !== 'copilot-sdk' && p.id !== 'codebuddy-sdk')));
  if (candidates.length === 0) {
    const localSdkConfigured = config.providers.some((p) => p.enabled && isEntryValid(p) && (p.id === 'copilot-sdk' || p.id === 'codebuddy-sdk'));
    fail(localSdkConfigured
      ? '当前部署环境不提供本机 Copilot / CodeBuddy SDK 服务。请在安装了对应 SDK 的本机开发环境中启动应用。'
      : '未配置可用的 AI 引擎，请先在设置中配置', { providers: config.providers.map((p) => ({ id: p.id, enabled: p.enabled, model: p.model })) });
  }
  let lastErr: unknown;
  for (const entry of candidates) {
    try {
      const entryCtx = { provider: entry.id, model: entry.model, hasApiKey: Boolean(entry.apiKey && entry.apiKey.trim()), systemLen: system.length, promptLen: newContent.length, historyLen: history.length };
      if (entry.id === 'chrome') {
        const transcript = history.map((h) => `${h.role}: ${h.content}`).join('\n');
        // 必须 await：否则 rejection 发生在 try/catch 之外，降级链会把第一个引擎的错误吞掉并直接抛终态。
        return await chromeComplete(system, `${transcript}${transcript ? '\n' : ''}user: ${newContent}`);
      }
      if (entry.id === 'copilot-sdk') {
        // 同上：异步拒绝必须落进本轮 try/catch，才能继续尝试下一个引擎。
        return await callCopilotSDKCompletion(entry.model || 'auto', system, newContent, history);
      }
      if (entry.id === 'codebuddy-sdk') {
        return await callCodeBuddySDKCompletion(entry.model, system, newContent, history);
      }
      const models = buildModels(entry);
      const model = getModel(models, entry);
      if (!model) fail(`未找到模型 ${entry.model}`, entryCtx);
      const toBlocks = (c: string) => (c && c.length ? [{ type: 'text', text: c }] : []);
      const msgs = [...history.map((h) => ({ role: h.role, content: toBlocks(h.content) })), { role: 'user', content: toBlocks(newContent) }] as any;
      const ctx: any = { systemPrompt: system, messages: msgs.map((m: any) => ({ role: m.role, content: m.content, timestamp: Date.now() })) };
      const res: any = await models.complete(model, ctx, {});
      if (res?.stopReason === 'error') {
        fail(res?.errorMessage ? `模型调用失败：${res.errorMessage}` : '模型调用返回错误（stopReason=error），请检查引擎配置或网络', { ...entryCtx, stopReason: res?.stopReason, errorMessage: res?.errorMessage });
      }
      const blocks: any[] = Array.isArray(res?.content) ? res.content : typeof res?.content === 'string' ? [{ type: 'text', text: res.content }] : [];
      const textBlock = blocks.find((b: any) => b?.type === 'text');
      const text = textBlock && 'text' in textBlock ? textBlock.text : '';
      if (text) return text;
      const hasThinking = blocks.some((b: any) => b?.type === 'thinking');
      fail(hasThinking ? '模型仅返回了思考过程、未生成正文（可能是 max_tokens 被推理 token 消耗完）' : '模型未返回文本', { ...entryCtx, stopReason: res?.stopReason, blockTypes: blocks.map((b: any) => b?.type), textLen: text.length });
    } catch (e) { lastErr = e; }
  }
  throw lastErr ?? new Error('所有 AI 引擎均调用失败');
}
interface CopilotSidebarProps {
  open: boolean; onClose: () => void; config: AIConfig; profile: LearnerProfile | null; session: InterviewSession | null; currentQuestion?: Question | null; onSessionComplete?: (record: SessionRecord) => Promise<void>;
  /** 当前学习体系；题库、画像和会话持久化均按课程隔离。 */
  trackId: LearningTrackId;
  bank: QuestionBank;
  courseLabel: string;
  /**
   * App 层持有的 Agent 面试会话状态（与「Agent 面试」页**同一份**，不是第二个 runtime）。
   *
   * 侧栏的面试模式全部读写它：出题 / 提交 / 继续 / 结束都落到同一个 `InterviewAgentSession`。
   * 这样「Agent 面试页」与「Copilot 侧栏」是同一场面试的两个视图，而不是两个 Agent
   * 靠一个反馈对象互相同步——后者必然在刷新、并发提交、暂停态上产生分歧。
   */
  agentInterview: AgentInterviewState;
  /**
   * Agent 面试页「让 Copilot 详细解释」传来的结构化上下文（桥接载荷）。
   * 非 null 时侧栏会自动发起一次讲解请求，并在消费后回调 `onInterviewContextConsumed` 清空。
   */
  interviewContext?: ActiveInterviewContext | null;
  onInterviewContextConsumed?: () => void;
  initialLearningPrompt?: { id: string; text: string } | null;
  onLearningPromptConsumed?: () => void;
}
const CONVERSATION_CONTEXT_KEY = 'ai-interview-conversation-context-v1';
function conversationContextStorageKey(trackId: LearningTrackId): string {
  return trackId === 'ai' ? CONVERSATION_CONTEXT_KEY : `${CONVERSATION_CONTEXT_KEY}:${trackId}`;
}
function loadConversationContext(trackId: LearningTrackId): ConversationContext {
  try {
    const raw = localStorage.getItem(conversationContextStorageKey(trackId));
    if (raw) return conversationContextSchema.parse(JSON.parse(raw));
  } catch {}
  return initialConversationContext();
}
const role: BubbleListProps['role'] = {
  assistant: { placement: 'start', variant: 'borderless', style: { maxWidth: '100%', margin: '0 0 4px', boxShadow: 'none' }, classNames: { root: 'copilot-assistant-bubble', content: 'copilot-assistant-message' }, styles: { content: { boxShadow: 'none', padding: '6px 0', maxWidth: '100%' } }, footer: (<Space size={0}><Button type="text" size="small" icon={<ReloadOutlined />} /><Button type="text" size="small" icon={<CopyOutlined />} /><Button type="text" size="small" icon={<LikeOutlined />} /><Button type="text" size="small" icon={<DislikeOutlined />} /></Space>) },
  user: { placement: 'end', style: { margin: '0 0 8px' }, styles: { content: { boxShadow: '0 1px 4px rgba(0,0,0,0.12)', borderRadius: 12 } } },
};
export default function CopilotSidebar({ open, onClose, config, profile, session, currentQuestion, onSessionComplete, agentInterview, interviewContext, onInterviewContextConsumed, initialLearningPrompt, onLearningPromptConsumed, trackId, bank, courseLabel }: CopilotSidebarProps) {
  const persisted = loadConversationSession(trackId);
  const persistSession = (value: ConversationSession) => saveConversationSession(value, trackId);
  const clearTrackSession = () => clearConversationSession(trackId);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string; key: string }[]>(() => persisted?.messages ?? []);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationContext, setConversationContext] = useState<ConversationContext>(() => persisted?.context ?? loadConversationContext(trackId));
  const [convSession, setConvSession] = useState<ConversationSession | null>(() => persisted);
  const [chatQuestion, setChatQuestion] = useState<Question | null>(() => {
    const ctx = persisted?.context ?? loadConversationContext(trackId);
    return ctx.currentQuestionId ? bank.questions.find((q) => q.id === ctx.currentQuestionId) ?? null : null;
  });
  const [width, setWidth] = useState(380);
  const [dragging, setDragging] = useState(false);
  /**
   * 由 Agent 面试反馈卡桥接而来的结构化上下文，供**下一轮** Copilot 请求使用。
   * 用 ref 而非 state：它是一次性的输入载荷，不应触发重渲染，也不该被渲染逻辑读取。
   * 在 handleCopilotChat 里取用后立即清空——否则后续无关提问会误用上一次的评分。
   */
  const pendingAnswerContextRef = useRef<AnswerContext | null>(null);
  const isMobile = useIsMobile();
  const listRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef(false);
  const configReady = isConfigValid(config);

  // Agent 模拟面试仅属于 AI 学习体系。其他课程不能读取、展示或受其运行状态影响。
  const isAiTrack = trackId === 'ai';
  const interviewRunning = isAiTrack && agentInterview.phase === 'running';
  const interviewDone = isAiTrack && agentInterview.phase === 'done';
  // 当前题：面试运行时用 Agent 会话的题；否则退回本侧栏自己的题（question 模式）。
  const activeInterviewQuestion = interviewRunning ? agentInterview.currentQuestion : null;
  /**
   * 面试运行时正在处理（提交 / 继续 / Agent 自主出题与评分）。
   *
   * 侧栏必须自己判一次：「Agent 面试」页与侧栏**可以同屏**，两边各有输入框与按钮，
   * 一个入口的 disabled 拦不住另一个。典型竞态是「Agent 正在评分 + 侧栏发『下一题』」——
   * 后者会并发改 session.currentQuestion。此处既禁用 Sender，也在 handleSend 里做代码层兜底。
   */
  const interviewBusy = interviewRunning && agentInterview.busy;

  // Persist context + messages together (P1-1)
  useEffect(() => {
    try { localStorage.setItem(conversationContextStorageKey(trackId), JSON.stringify(conversationContext)); } catch {}
  }, [conversationContext, trackId]);
  useEffect(() => {
    if (convSession) persistSession(convSession);
  }, [convSession, trackId]);

  /**
   * 「Agent 面试」页自己收尾时，侧栏这份 ConversationSession 也必须一起结束。
   *
   * 面试的**运行时**是共享的（App 层 useAgentInterview），但 ConversationSession 是侧栏自己那份
   * transcript / question-mode 状态。用户从独立 Agent 页点「结束面试」时，这条路径不经过侧栏的
   * end_interview 分支，于是 convSession 会留着 mode='interview' 与上一场的题目；下一次从侧栏
   * 开新面试时 `ensureSession` 直接复用它，两场面试的 transcript 就混进了同一条记录。
   */
  const previousAgentPhaseRef = useRef(agentInterview.phase);
  useEffect(() => {
    const previous = previousAgentPhaseRef.current;
    const current = agentInterview.phase;
    previousAgentPhaseRef.current = current;
    if (!isAiTrack) return;

    // 除了捕获本组件挂载期间的 running → done，也处理切换课程期间结束的 AI 面试：
    // 回到 AI 课程时若仍残留 interview ConversationSession，就清掉旧 transcript。
    const justFinished = previous === 'running' && current === 'done';
    const staleInterviewSession = current === 'done' && convSession?.context.mode === 'interview';
    if (!justFinished && !staleInterviewSession) return;

    setConvSession(null);
    clearTrackSession();
    setChatQuestion(null);
    // 保留「上一场已结束」标记，让用户明确自己已不在原面试中（与 end_interview 分支同口径）。
    setConversationContext({ ...initialConversationContext(), mode: 'interview', endedAt: Date.now() });
  }, [agentInterview.phase, isAiTrack, convSession?.context.mode]);

  useEffect(() => { if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight; }, [messages, loading]);
  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => { const newWidth = Math.round(window.innerWidth - e.clientX); setWidth(Math.min(600, Math.max(300, newWidth))); };
    const onUp = () => setDragging(false);
    window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onUp);
    document.body.style.cursor = 'col-resize'; document.body.style.userSelect = 'none';
    return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); document.body.style.cursor = ''; document.body.style.userSelect = ''; };
  }, [dragging]);

  // 面试运行时的生命周期由 App 层 useAgentInterview 统一管理（挂载恢复 / 卸载释放），
  // 侧栏不再持有 controller，也就没有需要在这里 dispose 的东西。

  const appendAssistant = (content: string) => {
    setMessages((prev) => {
      const next = [...prev, { role: 'assistant' as const, content, key: `${Date.now()}-a-${Math.random().toString(36).slice(2,6)}` }];
      // sync to convSession messages：convSession.context 是 Conversation 真源，不回退到外层陈旧的 conversationContext
      setConvSession((prevS) => {
        if (!prevS) return prevS;
        const updated: ConversationSession = { ...prevS, messages: next };
        persistSession(updated);
        return updated;
      });
      return next;
    });
  };

  // Ensure convSession exists, create if needed
  const ensureSession = (mode: 'question' | 'interview' = 'question'): ConversationSession => {
    if (convSession) return convSession;
    const sid = crypto.randomUUID();
    // 节奏取自共享的 Agent 会话（真源），不再是侧栏自己的 ref：
    // 同一场面试在「Agent 面试页」与侧栏必须呈现同一个节奏。
    const s = createConversationSession(sid, isAiTrack ? agentInterview.feedbackMode : undefined);
    s.context.mode = mode;
    s.messages = messages;
    return s;
  };

  /**
   * 反馈卡上的「继续下一题」：直接放行 App 层 Agent 会话的下一题（immediate 模式）。
   * 与文本输入「继续」走的是**同一个** `agentInterview.continueAfterFeedback`，
   * 因此按钮路径与文本路径不可能分叉（旧实现各自维护一套 step 投影，正是分叉的来源）。
   */
  const handleContinueFeedback = async () => {
    await agentInterview.continueAfterFeedback();
  };

  /**
   * 命令通道（ADR-064）：只处理「改变训练状态」的 5 个确定性动作。
   * 其余所有输入已在 routeUserMessage 处被判定为 copilot / answer，不会进到这里。
   */
  const handleCommand = async (
    command: { kind: 'start_interview' | 'ask_question' | 'continue_interview' | 'end_interview' | 're_evaluate'; topic?: string; difficulty?: Question['difficulty'] },
    ctx: { nextMessages: { role: 'user' | 'assistant'; content: string; key: string }[]; provider: ReturnType<typeof createLLMProvider> | null },
  ): Promise<void> => {
    const { nextMessages, provider } = ctx;
    const deps = { bank, profile: profile ?? emptyProfile(), config, provider };

    if (!isAiTrack && command.kind === 'start_interview') {
      appendAssistant('Agent 模拟面试目前只在 AI 学习体系中提供。当前课程仍可使用 Copilot 进行知识讲解、题目练习和答案分析。');
      return;
    }
    // 其他课程里的「下一题 / 换一道」表示继续选择题训练，不是 Agent 面试续题。
    if (!isAiTrack && command.kind === 'continue_interview') {
      command = { ...command, kind: 'ask_question' };
    }

    // --- end_interview ---
    if (command.kind === 'end_interview') {
      // 面试进行中：结束交给共享的 Agent 会话——它自己收尾（置 finished、删草稿、
      // 经 onComplete 写入 Learner Memory）。侧栏**不**重复落库，否则同一场面试会被记两次。
      if (interviewRunning) {
        // 等真实落库结果再说话：没有交付题目 / 保存失败时都不能谎报"成绩已写入"。
        const result = await agentInterview.endEarly();
        setConversationContext({ ...initialConversationContext(), mode: 'interview', endedAt: Date.now() });
        setChatQuestion(null);
        if (!result.ended) {
          appendAssistant('当前没有正在进行的面试。');
        } else if (!result.hadRecord) {
          appendAssistant('已结束本轮面试，但没有可保存的作答。');
        } else if (result.saved) {
          appendAssistant('已结束本轮面试，成绩已写入学习记录。');
        } else {
          appendAssistant(`已结束本轮面试，但成绩写入失败：${result.error ?? '未知原因'}。请在结果页重试保存。`);
        }
        return;
      }
      // 非面试（question / chat 模式）：沿用本侧栏自己的 ConversationSession 汇总。
      let assistantMsg = '已结束。';
      if (convSession && convSession.questions.length > 0 && onSessionComplete) {
        const record = toSessionRecord(convSession);
        if (record && record.questionResults.length > 0) {
          await onSessionComplete(record);
          assistantMsg = `已结束本次训练，共 ${record.questionResults.length} 题，均分 ${record.overall}。已写入学习记录。`;
        } else {
          assistantMsg = '已结束。当前没有可保存的作答。';
        }
      }
      // 先清掉 active session（setConvSession(null)），使后续 appendAssistant 内部的
      // setConvSession(prevS) 因 prevS 为 null 不再回写 localStorage，杜绝「clear→save」竞态。
      setConvSession(null);
      clearTrackSession();
      // 保留「上一 session 已结束」状态（endedAt），让用户明确自己已不在原面试中。
      setConversationContext({ ...initialConversationContext(), mode: 'interview', endedAt: Date.now() });
      setChatQuestion(null);
      appendAssistant(assistantMsg);
      return;
    }

    // --- re_evaluate：对最近一题用已存答案重跑评分（确定性，不消耗 LLM 意图分类）。 ---
    if (command.kind === 're_evaluate') {
      const lastQ = chatQuestion ?? convSession?.questions[convSession.questions.length - 1]?.question ?? null;
      if (!lastQ) { appendAssistant('当前没有可重新评分的题目。'); return; }
      const stored = convSession?.answers?.[lastQ.id];
      if (stored === undefined) { appendAssistant('还没有可重新评分的作答记录，请先作答。'); return; }
      const format = lastQ.formats.choice ? 'choice' as const : 'open' as const;
      const evaluation = await evaluateConversationAnswer({ question: lastQ, format }, stored, provider);
      setConvSession((prev) => {
        if (!prev) return prev;
        const updated = addEvaluationToSession(prev, lastQ.id, stored, evaluation);
        persistSession(updated);
        return updated;
      });
      if (!evaluation) appendAssistant('重新评分未得到有效结果。');
      else appendAssistant(`重新评分：${describeEvaluationSummary(evaluation)}`);
      return;
    }

    // --- ask_question / continue_interview / start_interview：出题 / 下一题 / 开始面试 ---
    let baseSession = convSession ?? ensureSession(command.kind === 'start_interview' ? 'interview' : 'question');
    // 升级策略收口到 shouldUpgradeToInterview（plan0831_6 P1-5 / 小问题）：唯一 policy。
    const shouldUpgrade = shouldUpgradeToInterview(baseSession, { intent: command.kind, difficulty: command.difficulty, topic: command.topic });
    const targetMode: 'question' | 'interview' = trackId === 'ai' && (command.kind === 'start_interview' || shouldUpgrade || baseSession.context.mode === 'interview') ? 'interview' : 'question';

    if (targetMode === 'interview') {
      // 面试运行时**不在这里**：它由 App 层 useAgentInterview 持有，与「Agent 面试」页同一份。
      // 侧栏只负责发起 / 放行，题目与反馈由状态直渲染（见渲染段的面试面板）。
      if (!interviewRunning) {
        // 画像未加载完成：Agent 的选题 / 追问方向全部来自 LearnerProfile，
        // 此时开局会让整场面试建立在空画像上，而且这份空画像会被写进草稿、续面后继续生效。
        // 会话层（useAgentInterview.startInner）也有同一道闸——此处只是把原因直接说给用户，
        // 而不是让「开始」静默失败。
        if (!agentInterview.profileReady) {
          appendAssistant('学习记录仍在加载，请稍候再开始模拟面试——需要你的历史画像来决定考察方向。');
          return;
        }
        // 首次进入：需要可用的 AI 引擎。检查交给 App 层会话（start 内部会 setError），
        // 这里只做一次前置提示，避免用户点了没反应。
        const entry = config.providers.find((p) => p.enabled && isEntryValid(p)) ?? null;
        if (!entry || !configReady) {
          appendAssistant('模拟面试需要配置可用的 AI 引擎（设置中配置 DeepSeek / OpenRouter / Gemini / 本地模型）。你也可以直接说“给我出一道题”做选择题训练。');
          setConvSession((prev) => prev ? { ...prev, messages: nextMessages } : prev);
          return;
        }
        // 先确保有会话承载 transcript（appendAssistant 只更新已存在的会话，
        // 否则首次从侧栏开面试时这几轮对话不会被持久化）。
        if (!convSession) setConvSession(ensureSession('interview'));
        appendAssistant('已开始模拟面试。题目见下方面板，直接回复选项字母作答；输入「继续」跳过，「结束」收尾。');
        await agentInterview.start();
        return;
      }
      // 面试进行中。两种语义必须分开：
      // - 正停在本题反馈上（immediate）→ 用户说「继续/下一题」= **确认反馈、放行下一题**；
      //   此时跳过会把已评分的题当作「放弃」处理并丢掉反馈卡，是错的。
      // - 否则 → 用户说「换一道/跳过」= 放弃当前题（不计分）并交付下一题。
      if (agentInterview.awaitingFeedback) {
        await agentInterview.continueAfterFeedback();
      } else {
        agentInterview.jumpToNextQuestion();
      }
      setConvSession((prev) => prev ? { ...prev, messages: nextMessages } : prev);
      return;
    }

    // ---- question 模式（非面试）：保持原确定性 askQuestion 逻辑 ----
    baseSession = { ...baseSession, messages: nextMessages };
    setConvSession(baseSession);
    let question: SessionQuestion | null = null;
    {
      // fallback to rank-based askQuestion with excludeIds = history
      const excludeIds = baseSession.context.questionHistory ?? baseSession.questions.map((q) => q.question.id);
      question = await askQuestion(deps, { topic: command.topic, difficulty: command.difficulty, excludeIds });
      // also try to handle topic alias miss: if no question due to topic filter, retry without topic
      if (!question && command.topic) {
        question = await askQuestion(deps, { difficulty: command.difficulty, excludeIds });
      }
    }
    if (!question) {
      appendAssistant('当前条件下没有找到可用题目。请换一个主题或题型。');
      setConvSession((prev) => prev ? { ...prev, messages: nextMessages } : prev);
    } else {
      const updated = addQuestionToSession(baseSession, question);
      updated.context.mode = targetMode;
      setConvSession(updated);
      setConversationContext(updated.context);
      setChatQuestion(question.question);
      const body = question.format === 'choice' && question.question.formats.choice
        ? `${question.question.question}\n\n${question.question.formats.choice.options.map((option, i) => `${String.fromCharCode(65 + i)}. ${option}`).join('\n')}\n\n请直接回复选项字母，或输入“继续/结束”。`
        : `${question.question.question}\n\n请作答；完成后我会按题库评分。输入“结束”可结束本轮训练。`;
      const withAssistant = [...nextMessages, { role: 'assistant' as const, content: body, key: `${Date.now()}-a` }];
      persistSession({ ...updated, messages: withAssistant });
      setMessages(withAssistant);
      return;
    }
  };

  /**
   * 答案通道（ADR-064）：当前确实有「待作答题目」且输入可解析为作答时才走这里。
   * 求助型输入（「这道题我不会」）已在 routeUserMessage 处被判定为 copilot，不会进来。
   */
  const handleAnswer = async (ctx: {
    content: string;
    nextMessages: { role: 'user' | 'assistant'; content: string; key: string }[];
    provider: ReturnType<typeof createLLMProvider> | null;
  }): Promise<void> => {
    const { content, nextMessages, provider } = ctx;
    // 面试进行中：作答提交给**共享**的 Agent 会话（与 Agent 面试页同一个 InterviewAgentSession）。
    // 题面取自该会话的当前题，而不是本侧栏的 chatQuestion——侧栏在面试模式下不再自己出题。
    if (interviewRunning && agentInterview.currentQuestion) {
      const answer = parseChatAnswer(agentInterview.currentQuestion.question, content);
      setConvSession((prev) => { if (!prev) return prev; const u = { ...prev, messages: nextMessages }; persistSession(u); return u; });
      await agentInterview.submit(answer);
      return;
    }
    if (!chatQuestion) {
      appendAssistant('当前没有可作答的题目，请先说“给我出一道题”。');
      setConvSession((prev) => { if (!prev) return prev; const u = { ...prev, messages: nextMessages }; persistSession(u); return u; });
      return;
    }
    // question 模式：原确定性评估
    const format = chatQuestion.formats.choice ? 'choice' as const : 'open' as const;
    const answer = parseChatAnswer(chatQuestion, content);
    const evaluation = await evaluateConversationAnswer({ question: chatQuestion, format }, answer, provider);
    setConvSession((prev) => {
      if (!prev) return prev;
      const updated = addEvaluationToSession(prev, chatQuestion.id, answer, evaluation);
      updated.messages = nextMessages;
      // also push assistant message later via state update
      persistSession(updated);
      setConversationContext(updated.context);
      return updated;
    });
    // Keep chatQuestion for display until next question; but clear pending via context
    if (!evaluation) {
      appendAssistant(configReady ? '当前回答暂未得到有效评分，请检查答案格式后重试。' : '当前题需要配置 AI 引擎才能评分（选择题已本地判分，若仍无分请检查选项格式如 A/B）。');
    } else {
      // Do NOT call onSessionComplete per question (P0-4). Aggregate only on end.
      const summary = describeEvaluationSummary(evaluation);
      appendAssistant(`评分完成：${summary}\n\n如需继续，请回复“下一题”；结束本轮请输入“结束”。`);
    }
  };

  /**
   * Copilot 通道（ADR-064 §7）：解释 / 提示 / 比较 / 追问 / 知识问答，零副作用。
   * 检索在调用模型之前完成（copilot.ts 内部），检索失败只降级为无依据问答。
   */
  const handleCopilotChat = async (
    content: string,
    nextMessages: { role: 'user' | 'assistant'; content: string; key: string }[],
  ): Promise<void> => {
    // 方案 A（ADR-065 P1-4）：首次进入 Copilot 即创建并持久化 session（mode=chat），
    // 保持与命令/答案通道一致的落库行为，使 transcript 随 ConversationSession 刷新可恢复。
    setConvSession((prev) => {
      if (prev) {
        const updated: ConversationSession = { ...prev, messages: nextMessages, context: { ...prev.context, mode: 'chat' } };
        persistSession(updated);
        return updated;
      }
      // 方案 A（ADR-065 P1-4）：首次进入 Copilot 即创建并持久化 session（mode=chat），
      // 使 transcript 随 ConversationSession 刷新可恢复，与命令/答案通道一致。
      const sid = crypto.randomUUID();
      const base = createConversationSession(sid);
      const created: ConversationSession = { ...base, messages: nextMessages, context: { ...base.context, mode: 'chat' } };
      persistSession(created);
      return created;
    });
    if (!configReady) {
      antMessage.warning('请先在设置中配置 AI 引擎；未配置时仍可直接请求选择题。');
      appendAssistant('当前未配置 AI 引擎。你仍可以说“给我出一道题”开始选择题训练；开放题评分和普通问答需要先配置 AI。');
      return;
    }
    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    const activeQuestion = chatQuestion ?? currentQuestion ?? (isAiTrack ? agentInterview.currentQuestion?.question : null) ?? null;
    // ADR-065 P0-2：从会话里取出用户实际作答与评分诊断，注入 Copilot，使其从"泛知识解释器"
    // 升级为"个性化教练"。当前题尚未作答（无 records）时为 null。
    // 优先取「Agent 面试反馈卡桥接而来」的上下文：那道题与它的评分不在本侧栏的 session 里，
    // 仅靠 convSession 查不到。取用后立即清空，保证只作用于触发它的那一轮。
    const bridged = pendingAnswerContextRef.current;
    pendingAnswerContextRef.current = null;
    const answerContext: AnswerContext | null =
      bridged ??
      (activeQuestion && convSession && Object.prototype.hasOwnProperty.call(convSession.answers, activeQuestion.id)
        ? { answer: convSession.answers[activeQuestion.id], evaluation: convSession.evaluations[activeQuestion.id] ?? null }
        : null);
    // 桥接上下文自带题目：它比 activeQuestion（本侧栏的当前题）更贴切，用于检索与提示构造。
    const questionForTurn = bridged?.question ?? activeQuestion;
    const result = await runCopilotTurn(
      { chat: (system, h, msg) => chatCopilot(config, system, h, msg) },
      { message: content, history, profile, activeQuestion: questionForTurn, session, answerContext, context: conversationContext },
    );
    setMessages((prev) => {
      const withAssistant = [...prev, { role: 'assistant' as const, content: result.reply, key: `${Date.now()}-a` }];
      setConvSession((prevS) => {
        if (!prevS) return prevS;
        // P0-1：convSession.context 是 Conversation 真源。首次进入纯 Chat 时 LLM 返回后这里必须用
        // prevS.context 并显式锁定 mode='chat'，不能回退到外层陈旧的 conversationContext（否则 mode
        // 可能被覆盖成 question，破坏刷新恢复与后续 command/answer 路由）。单独持有的 conversationContext
        // 只是 UI 派生状态，此处一并同步。
        // ADR-066 P1：把本轮解析出的知识锚点（检索 seeds）记回会话，作为下一轮 follow-up 的 graph 种子，
        // 让"那 reranker 呢？"在已锚定 RAG 的会话里稳定延续（检索失败 / 无锚点时保留上一轮）。
        const seeds = result.evidence?.seeds ?? [];
        const updated: ConversationSession = {
          ...prevS,
          messages: withAssistant,
          context: {
            ...prevS.context,
            mode: 'chat',
            activeKnowledgeIds: seeds.length ? seeds : prevS.context.activeKnowledgeIds,
          },
        };
        persistSession(updated);
        setConversationContext(updated.context);
        return updated;
      });
      return withAssistant;
    });
  };

  const handleSend = async (val: string, opts: { asCopilot?: boolean } = {}) => {
    const content = val.trim();
    if (!content || loadingRef.current) return;
    loadingRef.current = true;
    const userMsg = { role: 'user' as const, content, key: `${Date.now()}-u` };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    try {
      const provider = configReady ? createLLMProvider(config) : null;
      // 路由上下文：面试进行中时由共享 Agent 会话派生（见 interviewRoutingContext 的注释），
      // 而不是读侧栏自己的 ConversationSession——否则「A」会被判成 Copilot 提问而非一次作答。
      const routingContext = interviewRunning
        ? interviewRoutingContext(
            conversationContext,
            agentInterview.currentQuestion,
            agentInterview.awaitingFeedback,
          )
        : conversationContext;
      const routingQuestion = interviewRunning
        ? agentInterview.currentQuestion?.question ?? null
        : chatQuestion ?? currentQuestion ?? null;
      // 唯一通道决策点（ADR-064 §5）：命令优先、求助优先于作答、其余一律 Copilot。
      // 不再有「意图不确定 → 请说命令」的阻断：不确定就是 Copilot，把命令行降级成聊天框是产品定位错误。
      // `asCopilot`：由反馈卡桥接触发的讲解请求**绕过**路由判定——它按定义就是 Copilot 请求，
      // 不能因为此刻恰好有一道待作答题而被误判成 answer（那会把讲解文本当成用户作答提交）。
      const channel = opts.asCopilot
        ? ({ kind: 'copilot' } as const)
        : routeUserMessage(content, routingContext, routingQuestion);
      // Agent 仍在跑时，任何会改动会话的通道都必须让路。
      // 例外是「结束」命令：它是用户主动中止的逃生口（finalize 会先 abort 再收尾），不该被卡住。
      // Sender 的 disabled 只是第一道闸——快捷键、按钮、以及 Agent 面试页桥接来的载荷都可能绕过它。
      if (
        interviewBusy &&
        (channel.kind === 'answer' || (channel.kind === 'command' && channel.command.kind !== 'end_interview'))
      ) {
        appendAssistant('面试官还在处理上一题，请稍候再试。');
        return;
      }
      if (channel.kind === 'command') {
        await handleCommand(channel.command, { nextMessages, provider });
        return;
      }
      if (channel.kind === 'answer') {
        await handleAnswer({ content, nextMessages, provider });
        return;
      }
      await handleCopilotChat(content, nextMessages);
    } catch (e) {
      const msg = (e as Error).message || '请求失败';
      console.error('[Copilot] 对话失败（已记录到 errorLog）：', msg, { lastErr: e });
      appendAssistant(`⚠️ ${msg}`);
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  };

  /**
   * 消费 Agent 面试页桥接来的反馈上下文：把它转成 AnswerContext 交给 Copilot，
   * 并自动发起一次「详细解释」请求。
   *
   * 用 ref 记录已消费的载荷（而非依赖 handleSend 的稳定性）：handleSend 每次渲染都是新函数，
   * 若把它放进依赖数组，effect 会每渲染重跑一次；靠 `consumedRef` 保证同一份载荷只触发一次。
   */
  const consumedLearningPromptRef = useRef<string | null>(null);
  useEffect(() => {
    if (!open || !initialLearningPrompt) return;
    if (consumedLearningPromptRef.current === initialLearningPrompt.id) return;
    consumedLearningPromptRef.current = initialLearningPrompt.id;
    onLearningPromptConsumed?.();
    void handleSend(initialLearningPrompt.text, { asCopilot: true });
    // handleSend is recreated each render; only consume each one-shot prompt once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialLearningPrompt]);

  const consumedContextRef = useRef<ActiveInterviewContext | null>(null);
  useEffect(() => {
    if (!interviewContext) return;
    if (consumedContextRef.current === interviewContext) return; // 同一份载荷只消费一次
    consumedContextRef.current = interviewContext;
    pendingAnswerContextRef.current = toAnswerContext(interviewContext);
    onInterviewContextConsumed?.();
    void handleSend(ASK_COPILOT_ABOUT_FEEDBACK, { asCopilot: true });
    // 依赖刻意只含 interviewContext：handleSend 每次渲染都是新函数，纳入依赖会导致重复触发。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interviewContext]);

  const quickPrompts = [
    { key: 'question', label: '给我出一道题' },
    { key: 'explain', label: '解释当前题目涉及的知识点' },
    { key: 'hint', label: '给一点提示，但不要直接给答案' },
    { key: 'weak', label: '分析我的薄弱项并推荐下一步' },
    { key: 'mock', label: '模拟追问：基于我的回答继续提问' },
  ];

  // 窄屏下 Copilot 改为右侧浮层，且关闭时**整棵子树不渲染**。
  // 此前靠 CSS `@media` 里的 `.copilot-shell { position: fixed; width: 92vw !important }` 切换，
  // 但 `.copilot-shell` 这个类名在 open=false 时依然存在，`!important` 又会压过内联的 width:0
  // ⇒ 移动端永远有一块 92vw 的白色固定面板盖在 z-index 1000 上（内容因 open=false 不渲染，
  // 看到的就是一片空白）。结构问题用结构解决，别用 !important 盖。
  if (isMobile && !open) return null;

  const shellStyle: CSSProperties = isMobile
    ? {
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        maxWidth: '100vw',
        left: 0,
        minWidth: 0,
        zIndex: 1000,
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        borderLeft: 0,
        boxShadow: 'none',
      }
    : {
        width: open ? width : 0,
        minWidth: open ? 300 : 0,
        flexShrink: 0,
        borderLeft: open ? '1px solid #f0f0f0' : 'none',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: dragging ? 'none' : 'width 0.25s ease',
        alignSelf: 'stretch',
        minHeight: 0,
        position: 'relative',
      };

  return (
    <>
      {/* 浮层遮罩：点遮罩关闭。没有它，窄屏下面板盖住内容却没有明显的退出路径。 */}
      {isMobile && open && (
        <div
          onClick={onClose}
          style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(0,0,0,0.35)' }}
        />
      )}
      <div ref={sidebarRef} className="copilot-shell" style={shellStyle}>
      {/* 拖拽改宽只在宽屏有意义：窄屏是固定 92vw 的浮层，没有可拖的边界。 */}
      {open && !isMobile && (<div onMouseDown={() => setDragging(true)} onDoubleClick={() => setWidth(380)} title="拖拽调整宽度，双击重置" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 6, cursor: 'col-resize', zIndex: 10, background: dragging ? 'rgba(22,119,255,0.15)' : 'transparent' }} />)}
      {open && (<>
        <div className="copilot-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <Space size={10}><span className="copilot-brand-mark"><CommentOutlined /></span><span><Typography.Text className="copilot-title" strong>学习 Copilot</Typography.Text><Typography.Text className="copilot-subtitle" style={{ display: 'block' }}>{courseLabel} · 即时训练助手</Typography.Text></span></Space><Button type="text" icon={<CloseOutlined />} onClick={onClose} />
        </div>
        {currentQuestion && !chatQuestion && (<div className="copilot-context"><div className="copilot-context-label">正在辅导</div><div className="copilot-context-value">{currentQuestion.topic} · {currentQuestion.difficulty}</div></div>)}
        {conversationContext.endedAt && (<div className="copilot-context" style={{ background: '#fffbe6', borderColor: '#ffe58f' }}><div className="copilot-context-label">上一场训练已结束</div><div className="copilot-context-value">回复「下一题」开始新一轮{isAiTrack ? '，或「开始模拟面试」' : ''}。</div></div>)}
        {chatQuestion && (<div className="copilot-context" style={{ maxHeight: 220, overflowY: 'auto' }}><div className="copilot-context-label">题目模式 · {conversationContext.mode} · 已练 {convSession?.questions.length ?? 0} 题</div><Typography.Text strong>{chatQuestion.question}</Typography.Text>{chatQuestion.formats.choice && (<div style={{ marginTop: 8 }}>{chatQuestion.formats.choice.options.map((option, i) => (<div key={`${chatQuestion.id}-${i}`} style={{ fontSize: 12, marginTop: 4 }}>{String.fromCharCode(65 + i)}. {option}</div>))}</div>)}</div>)}
        <div ref={listRef} className="copilot-message-list" style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {messages.length === 0 ? (<><Welcome className="copilot-welcome" variant="borderless" title="你好，我来陪你练" description="解释考点、拆解思路、给出提示，也可以根据你的薄弱项安排下一步。" /><Prompts className="copilot-prompts" vertical title={<div className="copilot-prompts-title">从这里开始</div>} items={quickPrompts.map((p) => ({ key: p.key, description: p.label }))} onItemClick={(info) => handleSend(info?.data?.description as string)} />{!configReady && (<Typography.Text type="warning" style={{ fontSize: 12 }}>尚未配置 AI 引擎，Copilot 将无法联网作答。请先在“设置”中配置 DeepSeek / OpenRouter / Gemini / 本地模型等。</Typography.Text>)}</>) : (<Bubble.List items={messages.map((m) => ({ key: m.key, role: m.role, content: m.role === 'assistant' ? <XMarkdown className="x-markdown-light">{m.content}</XMarkdown> : m.content, loading: false }))} role={role} autoScroll />)}
          {loading && (
            <Bubble placement="start" variant="borderless" content={(
              <Space direction="vertical" size={6} style={{ width: '100%' }}>
                <Think title="正在思考" loading defaultExpanded={false}>正在处理问题并组织回答。</Think>
                <ThoughtChain items={[{ key: 'request', title: '调用 AI 引擎', status: 'loading', description: '等待模型响应' }]} />
              </Space>
            )} />
          )}
          {/* ── 面试面板（与「Agent 面试」页共用同一份会话状态，故直接由状态渲染）──
              刻意不把题目塞进 messages：messages 是纯字符串、会被持久化，而题目/反馈是
              运行时的派生视图。用 effect 把状态同步成消息，既会重复追加（StrictMode 双调用），
              也会让「消息」与「runtime 真源」脱节——正是两个 runtime 时代的旧毛病。 */}
          {interviewRunning && activeInterviewQuestion && !agentInterview.awaitingFeedback && (
            <div className="copilot-context" style={{ maxHeight: 260, overflowY: 'auto' }}>
              <div className="copilot-context-label">
                模拟面试 · 已考察 {agentInterview.evaluatedCount} 题
                {agentInterview.feedbackMode === 'immediate' ? ' · 逐题反馈' : ''}
              </div>
              <Typography.Text strong>{activeInterviewQuestion.question.question}</Typography.Text>
              {activeInterviewQuestion.question.formats.choice && (
                <div style={{ marginTop: 8 }}>
                  {activeInterviewQuestion.question.formats.choice.options.map((option, i) => (
                    <div key={`${activeInterviewQuestion.question.id}-${i}`} style={{ fontSize: 12, marginTop: 4 }}>
                      {String.fromCharCode(65 + i)}. {option}
                    </div>
                  ))}
                </div>
              )}
              <Typography.Paragraph type="secondary" style={{ fontSize: 12, margin: '8px 0 0' }}>
                {agentInterview.busy || agentInterview.submitting
                  ? '面试官思考中…'
                  : '回复选项字母或文字作答；输入「继续」跳过，「结束」收尾。'}
              </Typography.Paragraph>
            </div>
          )}
          {/* 逐题反馈卡（immediate）：与独立 Agent 面试页共用同一组件与同一份投影 */}
          {isAiTrack && agentInterview.awaitingFeedback && agentInterview.feedback && (
            <InterviewFeedbackCard
              feedback={agentInterview.feedback}
              onContinue={() => void handleContinueFeedback()}
              continuing={agentInterview.continuing}
            />
          )}
          {interviewDone && (
            <div className="copilot-context">
              <div className="copilot-context-label">本轮面试已结束</div>
              <div className="copilot-context-value">
                共 {agentInterview.summary?.asked ?? 0} 题，综合 {agentInterview.summary?.overall ?? 0} 分，
                {/* 落库失败时不得宣称「已写入学习记录」——那是在骗用户。草稿已保留，可重试。 */}
                {agentInterview.saveError ? '成绩未能写入学习记录（草稿已保留）。' : '已写入学习记录。'}
              </div>
              {agentInterview.saveError && (
                <Typography.Text type="danger" style={{ fontSize: 12 }}>
                  {agentInterview.saveError}
                </Typography.Text>
              )}
            </div>
          )}
          {isAiTrack && agentInterview.error && (
            <Typography.Text type="danger" style={{ fontSize: 12 }}>{agentInterview.error}</Typography.Text>
          )}
        </div>
        <Flex gap={8} wrap="wrap" style={{ padding: '0 12px' }}>
          <Button size="small" icon={<ScheduleOutlined />} onClick={() => handleSend('请解释当前题目的核心知识点和考察角度')}>讲考点</Button>
          <Button size="small" icon={<ProductOutlined />} onClick={() => handleSend('请给我一点解题提示，不要直接给答案')}>给提示</Button>
          {convSession && convSession.questions.length>0 && (<Button size="small" onClick={() => handleSend('结束')}>结束训练</Button>)}
        </Flex>
        <div className="copilot-composer">
          <Sender className="copilot-sender" value={input} onChange={setInput} onSubmit={(value) => handleSend(value)} loading={loading}
            placeholder={configReady ? '输入问题，Shift+Enter 换行…' : '可先说“给我出一道题”；普通问答需配置 AI…'}
            disabled={loading || (isAiTrack && (agentInterview.submitting || agentInterview.continuing)) || interviewBusy} />
        </div>
      </>)}
      </div>
    </>
  );
}
