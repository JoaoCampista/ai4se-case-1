import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';
import type { Fetcher } from './api';

afterEach(cleanup);

// O dublê responde como o servidor responderia, inclusive recusando (AGENTS.md, Regra 2).
const answering = (status: number, body: unknown): Fetcher => {
  return async () => new Response(JSON.stringify(body), { status });
};

describe('App', () => {
  it('mostra o servidor no ar quando a saúde responde no formato do contrato', async () => {
    render(<App fetcher={answering(200, { status: 'ok', service: 'api' })} />);
    expect(screen.getByRole('status').textContent).toBe('Conferindo o servidor…');
    expect((await screen.findByText('Servidor no ar (api).')).getAttribute('role')).toBe('status');
  });

  it('mostra erro quando o servidor falha ou responde fora do contrato', async () => {
    render(<App fetcher={answering(500, { error: { code: 'internal', message: 'x' } })} />);
    expect((await screen.findByRole('alert')).textContent).toBe(
      'Não foi possível falar com o servidor.',
    );
    cleanup();
    render(<App fetcher={answering(200, { status: 'degraded' })} />);
    expect((await screen.findByRole('alert')).textContent).toBe(
      'Não foi possível falar com o servidor.',
    );
  });
});
