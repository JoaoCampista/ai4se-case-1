import { describe, expect, it } from 'vitest';
import { ApiErrorSchema, HealthSchema, ROUTES } from '../src/index';

describe('contrato', () => {
  it('aceita a saúde válida e recusa status desconhecido', () => {
    expect(HealthSchema.parse({ status: 'ok', service: 'api' })).toEqual({
      status: 'ok',
      service: 'api',
    });
    expect(HealthSchema.safeParse({ status: 'degraded', service: 'api' }).success).toBe(false);
    expect(HealthSchema.safeParse({ status: 'ok' }).success).toBe(false);
  });

  it('o erro tem código e mensagem, e a rota de saúde fica sob /api', () => {
    expect(ApiErrorSchema.safeParse({ error: { code: 'not_found', message: 'x' } }).success).toBe(
      true,
    );
    expect(ApiErrorSchema.safeParse({ error: 'x' }).success).toBe(false);
    expect(ROUTES.health).toBe('/api/health');
    for (const route of Object.values(ROUTES)) {
      expect(route.startsWith('/api/')).toBe(true);
    }
  });
});
