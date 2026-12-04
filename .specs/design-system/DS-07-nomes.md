---
id: DS-07-nomes
kind: design_system_spec
title: Design System §7 — Nomes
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

# Design System §7 — Nomes

> **Normativo** (AGENTS.md Regra 13). Snapshot do que o código JÁ faz; obrigatório dali em diante. Desvio exige ADR.

## Escopo
Nomes de pacote, de rota e de arquivo de teste. Fica fora o estilo de código, que é do Prettier e do ESLint.

## Regras
1. **R1 —** Cada workspace se chama `@case/` seguido do nome da pasta.
2. **R2 —** Toda rota da API é declarada em `ROUTES`, no contrato, e começa com `/api/`.
3. **R3 —** Arquivo de teste termina em `.test.ts` ou `.test.tsx`: em `test/` no servidor e no contrato, ao lado do componente no front.

## Enforcement
| Regra | Como é cobrada | Onde |
|---|---|---|
| R1 | Conferência dos workspaces, dentro de `npm run lint` | scripts/check-workspaces.mjs |
| R2 | Teste do contrato percorre `ROUTES` | packages/contract/test/contract.test.ts |
| R3 | `include` do Vitest de cada workspace: arquivo fora do padrão não roda, e a conferência dos workspaces acusa teste fora do lugar | apps/api/vitest.config.ts, apps/web/vite.config.ts, scripts/check-workspaces.mjs |

## Exemplos canônicos
`packages/contract/package.json` declara `@case/contract`; `ROUTES.health` vale `/api/health`.

## Anti-padrões
- Rota escrita como texto solto no front ou no servidor: muda de um lado só.

## Changelog
- 1.0.0 (2026-12-04): semente.
