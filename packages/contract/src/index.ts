// Fonte única do contrato entre o front e o servidor (AGENTS.md, Regra 14; DS-00 R3).
// Rotas e formatos vivem aqui; apps/web e apps/api importam, nunca redefinem.
import { z } from 'zod';

export const ROUTES = {
  health: '/api/health',
} as const;

export const HealthSchema = z.object({
  status: z.literal('ok'),
  service: z.string().min(1),
});
export type Health = z.infer<typeof HealthSchema>;

// Formato único de erro da API (Constitution §3, segurança).
export const ApiErrorSchema = z.object({
  error: z.object({
    code: z.string().min(1),
    message: z.string().min(1),
  }),
});
export type ApiError = z.infer<typeof ApiErrorSchema>;
