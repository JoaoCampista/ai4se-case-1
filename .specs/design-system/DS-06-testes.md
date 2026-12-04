---
id: DS-06-testes
kind: design_system_spec
title: Design System §6 — Testes
parent: CONST-001
version: 1.0.0
status: in_review
owners: [joaocampista]
related_adrs: [ADR-002]
last_updated: 2026-12-04
spec_hash: pending
status_history:
  - { version: 1.0.0, status: in_review, date: 2026-12-04, note: "semente (F-SETUP-V1)" }
---

# Design System §6 — Testes

> **Normativo** (AGENTS.md Regra 13). Snapshot do que o código JÁ faz; obrigatório dali em diante. Desvio exige ADR.

## Escopo
Onde os testes moram, como rodam e o que não podem tocar. Fica fora a estratégia de teste de cada feature (isso é da spec).

## Regras
1. **R1 —** Todo workspace tem os scripts `typecheck` e `test`, e `npm test` na raiz roda todos.
2. **R2 —** Teste não usa a rede: o front recebe o cliente HTTP por parâmetro e o servidor é testado pela função, sem porta fixa.
3. **R3 —** O dublê responde como o servidor responderia, inclusive com erro e com resposta fora do contrato.

## Enforcement
| Regra | Como é cobrada | Onde |
|---|---|---|
| R1 | Conferência dos workspaces, dentro de `npm run lint` | scripts/check-workspaces.mjs |
| R2 | ESLint `no-restricted-globals` (fetch) nos arquivos de teste | eslint.config.js |
| R3 | O teste do front cobre o erro 500 e a resposta fora do contrato; sem esses casos a AC-3 da F-SETUP-V1 fica sem prova | apps/web/src/App.test.tsx |

## Exemplos canônicos
`apps/web/src/App.test.tsx` injeta `answering(500, …)` e `answering(200, { status: 'degraded' })`; `apps/api/test/health.test.ts` usa `request(createApp())`.

## Anti-padrões
- Dublê que aceita tudo: o teste fica verde e não prova nada.
- Teste que chama `fetch` de verdade: falha sem rede e passa por acaso com ela.

## Changelog
- 1.0.0 (2026-12-04): semente.
