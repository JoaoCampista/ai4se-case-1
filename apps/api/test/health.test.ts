import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { ApiErrorSchema, HealthSchema, ROUTES } from '@case/contract';
import { createApp } from '../src/app';

describe('api', () => {
  it('responde a saúde no formato do contrato', async () => {
    const response = await request(createApp()).get(ROUTES.health);
    expect(response.status).toBe(200);
    expect(HealthSchema.parse(response.body)).toEqual({ status: 'ok', service: 'api' });
  });

  it('rota desconhecida devolve 404 no formato único de erro', async () => {
    const response = await request(createApp()).get('/api/nao-existe');
    expect(response.status).toBe(404);
    expect(ApiErrorSchema.parse(response.body).error.code).toBe('not_found');
  });
});
