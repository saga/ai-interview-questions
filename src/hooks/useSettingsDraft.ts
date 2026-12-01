import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { App as AntdApp } from 'antd';
import type { AIConfig } from '../schemas/ai-config';
import { parseConfigJSON, stringifyConfig } from '../storage/settings';
import { INTERVIEW_AGENT_OPENING_INSTRUCTION } from '../agent/prompt';

export interface PromptDraft {
  /** 用户自定义指令（目标 / 风格 / 偏好层）；为空表示仅用内置安全层 + 契约层。 */
  agentInstructions: string;
  /** Agent 开场指令（首轮 user 消息）；为空回退默认 `INTERVIEW_AGENT_OPENING_INSTRUCTION`。 */
  agentOpening: string;
}

/**
 * 设置页编辑状态。常规设置与提示词在停止输入后自动保存；
 * 高级 JSON 保留显式校验/应用，切换页面时编辑内容不会丢失。
 */
export interface SettingsEditor {
  draft: AIConfig;
  setDraft: Dispatch<SetStateAction<AIConfig>>;
  text: string;
  setText: Dispatch<SetStateAction<string>>;
  promptDraft: PromptDraft;
  setPromptDraft: Dispatch<SetStateAction<PromptDraft>>;
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
  updateProvider: (index: number, patch: Partial<AIConfig['providers'][number]>) => void;
  moveProvider: (index: number, direction: -1 | 1) => void;
  handleSave: () => void;
}

export function useSettingsDraft(
  config: AIConfig,
  onSave: (c: AIConfig) => void,
  message: ReturnType<typeof AntdApp.useApp>['message'],
): SettingsEditor {
  const [text, setText] = useState(() => stringifyConfig(config));
  const [draft, setDraft] = useState<AIConfig>(config);
  const [promptDraft, setPromptDraft] = useState<PromptDraft>(() => ({
    agentInstructions: config.prompts?.agentInstructions ?? '',
    agentOpening: config.prompts?.agentOpening ?? INTERVIEW_AGENT_OPENING_INSTRUCTION,
  }));
  const [activeTab, setActiveTab] = useState('settings');
  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;

  // 已保存配置变化时同步编辑态；切换页面不会丢失草稿。
  useEffect(() => {
    setDraft(config);
    setText(stringifyConfig(config));
    setPromptDraft({
      agentInstructions: config.prompts?.agentInstructions ?? '',
      agentOpening: config.prompts?.agentOpening ?? INTERVIEW_AGENT_OPENING_INSTRUCTION,
    });
  }, [config]);

  // 常规表单和提示词自动保存；JSON 编辑器仍保留显式校验/应用，
  // 避免半截 JSON 在输入过程中被写入。
  useEffect(() => {
    const agentInstructions = promptDraft.agentInstructions.trim();
    const agentOpening = promptDraft.agentOpening.trim();
    const prompts = agentInstructions || agentOpening !== INTERVIEW_AGENT_OPENING_INSTRUCTION
      ? { agentInstructions: agentInstructions || undefined, agentOpening: agentOpening || undefined }
      : undefined;
    const next: AIConfig = { ...draft, prompts };
    if (stringifyConfig(next) === stringifyConfig(config)) return;
    const timer = setTimeout(() => onSaveRef.current(next), 600);
    return () => clearTimeout(timer);
  }, [draft, promptDraft, config]);

  const updateProvider = (index: number, patch: Partial<AIConfig['providers'][number]>) => {
    setDraft((current) => ({
      ...current,
      providers: current.providers.map((provider, i) => (i === index ? { ...provider, ...patch } : provider)),
    }));
  };

  const moveProvider = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= draft.providers.length) return;
    setDraft((current) => {
      const providers = [...current.providers];
      [providers[index], providers[target]] = [providers[target], providers[index]];
      return { ...current, providers };
    });
  };

  const handleSave = () => {
    const res = parseConfigJSON(text);
    if (!res.ok) {
      message.error(res.error);
      return;
    }
    onSave(res.config);
    setDraft(res.config);
    message.success('配置已应用');
  };

  return {
    draft,
    setDraft,
    text,
    setText,
    promptDraft,
    setPromptDraft,
    activeTab,
    setActiveTab,
    updateProvider,
    moveProvider,
    handleSave,
  };
}
