import type { ProviderEntry } from '../schemas/ai-config';
import { isEntryValid } from './provider';
import { chromeAvailability } from './chrome';
import { normalizeBaseUrl } from './local';

const PROBE_TIMEOUT_MS = 2500;
export type ProviderDetectionState = 'ready' | 'needs-configuration' | 'needs-login' | 'checking-login' | 'unavailable';
export interface ProviderDetection { state: ProviderDetectionState; detail: string }

async function requestJson(url: string, init: RequestInit = {}): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
  try {
    const headers = new Headers(init.headers);
    headers.set('Accept', 'application/json');
    const response = await fetch(url, { ...init, signal: controller.signal, cache: 'no-store', headers });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    return typeof body === 'object' && body !== null && !Array.isArray(body) ? body as Record<string, unknown> : null;
  } catch { return null; } finally { clearTimeout(timer); }
}

/** Distinguish provider registration, configuration, and actual runtime readiness. */
export async function detectProvider(entry: ProviderEntry): Promise<ProviderDetection> {
  switch (entry.id) {
    case 'chrome': {
      const status = await chromeAvailability();
      if (status === 'available') return { state: 'ready', detail: 'Chrome 本地模型已就绪' };
      if (status === 'downloadable') return { state: 'needs-configuration', detail: '支持 Prompt API，但模型尚未下载' };
      if (status === 'downloading') return { state: 'needs-configuration', detail: 'Chrome 模型正在下载，暂不可调用' };
      return { state: 'unavailable', detail: '当前浏览器不支持 Prompt API' };
    }
    case 'local': {
      const headers = new Headers();
      if (entry.apiKey.trim()) headers.set('Authorization', `Bearer ${entry.apiKey.trim()}`);
      const body = await requestJson(`${normalizeBaseUrl(entry.baseUrl)}/models`, {
        method: 'GET', headers, mode: 'cors', credentials: 'omit',
      });
      return body && Array.isArray(body.data)
        ? { state: 'ready', detail: '本地服务可访问，已返回模型列表' }
        : { state: 'unavailable', detail: '本地服务未启动或未返回兼容模型列表' };
    }
    case 'deepseek':
    case 'google':
      return isEntryValid(entry)
        ? { state: 'ready', detail: '模型与 API Key 已配置；网络和密钥有效性将在首次调用时验证' }
        : { state: 'needs-configuration', detail: '需要填写模型 ID 和 API Key' };
    case 'copilot-sdk': {
      const body = await requestJson('/api/copilot-sdk/status', { credentials: 'same-origin' });
      if (body?.available !== true) return { state: 'unavailable', detail: '本机 Copilot SDK 服务不可用' };
      return body.authenticated === true
        ? { state: 'ready', detail: 'Copilot SDK 已连接且 GitHub 身份已认证' }
        : { state: 'needs-login', detail: 'SDK 已启动，但 GitHub Copilot 尚未认证' };
    }
    case 'codebuddy-sdk': {
      const body = await requestJson('/api/codebuddy-sdk/status', { credentials: 'same-origin' });
      if (body?.available !== true) return { state: 'unavailable', detail: '未检测到 CodeBuddy CLI / SDK 运行环境' };
      return body.authenticated === true
        ? { state: 'ready', detail: 'CodeBuddy SDK 运行环境和 API Key 已就绪' }
        : { state: 'checking-login', detail: '已检测到 CodeBuddy CLI；CLI 登录态将在首次调用时由 SDK 验证' };
    }
  }
}
