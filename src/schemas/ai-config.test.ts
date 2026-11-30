import { describe, it, expect } from 'vitest';
import { aiConfigSchema } from './ai-config';

describe('aiConfigSchema', () => {
  it('accepts valid config with single provider', () => {
    expect(() =>
      aiConfigSchema.parse({
        providers: [{ id: 'deepseek', enabled: true, model: 'deepseek-flash', apiKey: 'sk-x' }],
        generateOpenQuestions: false,
        masteryThreshold: 75,
      }),
    ).not.toThrow();
  });
  it('coerces any non-true runtimeVariantEnabled to false', () => {
    for (const bad of [undefined, '', 'yes', 1, 0, null, {}, []]) {
      const parsed = aiConfigSchema.parse({ providers: [{ id: 'chrome' }], runtimeVariantEnabled: bad });
      expect(parsed.runtimeVariantEnabled).toBe(false);
    }
  });

  it('preserves explicit runtimeVariantEnabled: true', () => {
    const parsed = aiConfigSchema.parse({
      providers: [{ id: 'chrome' }],
      runtimeVariantEnabled: true,
    });
    expect(parsed.runtimeVariantEnabled).toBe(true);
  });
  it('rejects unknown provider id', () => {
    expect(() =>
      aiConfigSchema.parse({
        providers: [{ id: 'unknown', enabled: true, model: 'm', apiKey: 'k' }],
      }),
    ).toThrow();
  });

  it('accepts chrome without apiKey/model', () => {
    expect(() =>
      aiConfigSchema.parse({
        providers: [{ id: 'chrome', enabled: true, model: '', apiKey: '' }],
      }),
    ).not.toThrow();
  });

  it('accepts local with baseUrl', () => {
    expect(() =>
      aiConfigSchema.parse({
        providers: [{ id: 'local', enabled: true, model: 'local-model', apiKey: '', baseUrl: 'http://127.0.0.1:8888/v1' }],
      }),
    ).not.toThrow();
  });
});
