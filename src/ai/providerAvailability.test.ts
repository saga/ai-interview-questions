import { afterEach, describe, expect, it, vi } from 'vitest';
import { detectProvider } from './providerAvailability';
import type { ProviderEntry } from '../schemas/ai-config';

afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });
function entry(id: ProviderEntry['id'], patch: Partial<ProviderEntry> = {}): ProviderEntry {
  return { id, enabled: true, model: 'test-model', apiKey: '', baseUrl: '', ...patch };
}

describe('detectProvider', () => {
  it('does not treat unconfigured cloud providers as ready', async () => {
    await expect(detectProvider(entry('deepseek'))).resolves.toMatchObject({ state: 'needs-configuration' });
    await expect(detectProvider(entry('google'))).resolves.toMatchObject({ state: 'needs-configuration' });
  });
  it('requires both model and API key for cloud configuration', async () => {
    await expect(detectProvider(entry('deepseek', { apiKey: 'key' }))).resolves.toMatchObject({ state: 'ready' });
    await expect(detectProvider(entry('google', { model: '', apiKey: 'key' }))).resolves.toMatchObject({ state: 'needs-configuration' });
  });
  it('requires Chrome model readiness, not merely Prompt API presence', async () => {
    vi.stubGlobal('LanguageModel', { availability: vi.fn().mockResolvedValue('downloadable') });
    await expect(detectProvider(entry('chrome'))).resolves.toMatchObject({ state: 'needs-configuration' });
    vi.stubGlobal('LanguageModel', { availability: vi.fn().mockResolvedValue('available') });
    await expect(detectProvider(entry('chrome'))).resolves.toMatchObject({ state: 'ready' });
  });
  it('requires a real OpenAI-compatible models response for local services', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(detectProvider(entry('local'))).resolves.toMatchObject({ state: 'unavailable' });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ data: [{ id: 'x' }] }), { status: 200 })));
    await expect(detectProvider(entry('local'))).resolves.toMatchObject({ state: 'ready' });
  });
  it('requires authenticated SDK status for Copilot; an HTML fallback is not success', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html/>', { status: 200 })));
    await expect(detectProvider(entry('copilot-sdk'))).resolves.toMatchObject({ state: 'unavailable' });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ available: true, authenticated: false }), { status: 200 })));
    await expect(detectProvider(entry('copilot-sdk'))).resolves.toMatchObject({ state: 'needs-login' });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ available: true, authenticated: true }), { status: 200 })));
    await expect(detectProvider(entry('copilot-sdk'))).resolves.toMatchObject({ state: 'ready' });
  });
  it('does not claim CodeBuddy CLI login is verified without an API key', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ available: true, authenticated: null }), { status: 200 })));
    await expect(detectProvider(entry('codebuddy-sdk'))).resolves.toMatchObject({ state: 'checking-login' });
  });
});
