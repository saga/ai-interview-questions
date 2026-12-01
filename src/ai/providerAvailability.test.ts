import { afterEach, describe, expect, it, vi } from 'vitest';
import { isProviderSupported } from './providerAvailability';
import type { ProviderEntry } from '../schemas/ai-config';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function entry(id: ProviderEntry['id'], patch: Partial<ProviderEntry> = {}): ProviderEntry {
  return { id, enabled: true, model: 'test-model', apiKey: '', baseUrl: '', ...patch };
}

describe('isProviderSupported', () => {
  it('hides the local engine when its OpenAI-compatible server is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(isProviderSupported(entry('local'))).resolves.toBe(false);
  });

  it('shows the local engine only when the server exposes a models list', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: [{ id: 'test-model' }] }), { status: 200 }),
    ));
    await expect(isProviderSupported(entry('local'))).resolves.toBe(true);
  });

  it('hides local endpoints that do not return an OpenAI-compatible models list', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('not found', { status: 404 })));
    await expect(isProviderSupported(entry('local'))).resolves.toBe(false);
  });

  it('detects the Copilot SDK only when its local Vite endpoint exists', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 405 })));
    await expect(isProviderSupported(entry('copilot-sdk'))).resolves.toBe(true);
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 404 })));
    await expect(isProviderSupported(entry('copilot-sdk'))).resolves.toBe(false);
  });

  it('detects the CodeBuddy SDK only when its local Vite endpoint exists', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 405 })));
    await expect(isProviderSupported(entry('codebuddy-sdk'))).resolves.toBe(true);
  });

  it('keeps cloud engines available for configuration', async () => {
    await expect(isProviderSupported(entry('deepseek'))).resolves.toBe(true);
    await expect(isProviderSupported(entry('google'))).resolves.toBe(true);
  });
});
