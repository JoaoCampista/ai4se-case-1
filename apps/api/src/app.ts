// O servidor como função: os testes recebem o app sem abrir porta fixa (AGENTS.md, Regra 15).
import express, { type ErrorRequestHandler, type Express } from 'express';
import { ROUTES, type ApiError, type Health } from '@case/contract';

export function createApp(): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  app.get(ROUTES.health, (_req, res) => {
    const body: Health = { status: 'ok', service: 'api' };
    res.json(body);
  });

  // Rota desconhecida e erro inesperado saem no formato único do contrato, sem detalhe interno.
  app.use((_req, res) => {
    const body: ApiError = { error: { code: 'not_found', message: 'Rota não encontrada.' } };
    res.status(404).json(body);
  });
  const onError: ErrorRequestHandler = (_err, _req, res, _next) => {
    const body: ApiError = { error: { code: 'internal', message: 'Erro interno.' } };
    res.status(500).json(body);
  };
  app.use(onError);
  return app;
}
