import type { ProviderEntry } from '../schemas/ai-config';
import { chromeAvailability } from './chrome';
import { normalizeBaseUrl } from './local';

const PROBE_TIMEOUT_MS = 1800;

async function probe(
  url: string,
  init: RequestInit,
  accept: (response: Response) => boolean | Promise<boolean>,
): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
  try {
    const response = await fetch(url, { ...init, signal: controller.signal, cache: 'no-store' });
    return await accept(response);
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Detect whether an engine has the runtime support required in this browser.
 * Cloud engines are always part of the app; their credentials are validated
 * separately when building the provider chain.
 */
export async function isProviderSupported(entry: ProviderEntry): Promise<boolean> {
  switch (entry.id) {
    case 'chrome':
      return (await chromeAvailability()) !== 'unavailable';
    case 'local': {
      const baseUrl = normalizeBaseUrl(entry.baseUrl);
      const headers = new Headers({ Accept: 'application/json' });
      if (entry.apiKey.trim()) headers.set('Authorization', `Bearer ${entry.apiKey.trim()}`);
      return probe(
        `${baseUrl}/models`,
        { method: 'GET', headers, mode: 'cors', credentials: 'omit' },
        async (response) => {
          if (!response.ok) return false;
          try {
            const body: unknown = await response.json();
            return typeof body === 'object' && body !== null &&
              Array.isArray((body as { data?: unknown }).data);
          } catch {
            return false;
          }
        },
      );
    }
    case 'copilot-sdk':
      return probe('/api/copilot-sdk/complete', { method: 'GET', credentials: 'same-origin' },
        (response) => response.status === 405 || response.ok);
    case 'codebuddy-sdk':
      return probe('/api/codebuddy-sdk/complete', { method: 'GET', credentials: 'same-origin' },
        (response) => response.status === 405 || response.ok);
    case 'deepseek':
    case 'google':
      return true;
  }
}
