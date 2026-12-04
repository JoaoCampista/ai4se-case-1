---
id: DS-00-arquitetura
kind: design_system_spec
title: Design System §0 — Arquitetura e fronteiras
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

# Design System §0 — Arquitetura e fronteiras

> **Normativo** (AGENTS.md Regra 13). Snapshot do que o código JÁ faz; obrigatório dali em diante. Desvio exige ADR.

## Escopo
As três partes do monorepo e quem pode importar quem. Fica fora a organização interna de cada parte.

## Regras
1. **R1 —** O front (`apps/web`) fala com o servidor só por HTTP e pelo contrato: não importa `apps/api`, Express nem módulo do Node.
2. **R2 —** O servidor (`apps/api`) não importa o front nem React.
3. **R3 —** O contrato (`packages/contract`) não importa front, servidor nem runtime; rotas e formatos vivem só nele.
4. **R4 —** O servidor é uma função (`createApp`) separada do processo que abre a porta.

## Enforcement
| Regra | Como é cobrada | Onde |
|---|---|---|
| R1 | ESLint `no-restricted-imports` nos arquivos do front | eslint.config.js |
| R2 | ESLint `no-restricted-imports` nos arquivos do servidor | eslint.config.js |
| R3 | ESLint `no-restricted-imports` nos arquivos do contrato | eslint.config.js |
| R4 | O teste do servidor importa `createApp` e não abre porta; sem a função ele não compila | apps/api/test/health.test.ts |

## Exemplos canônicos
`apps/web/src/api.ts` importa `HealthSchema` e `ROUTES` de `@case/contract`; `apps/api/src/app.ts` exporta `createApp` e `apps/api/src/server.ts` só abre a porta.

## Anti-padrões
- Copiar um tipo do contrato para dentro do front "para desacoplar": os dois lados divergem em silêncio.
- Abrir a porta dentro do módulo do app: o teste passa a depender de porta livre.

## Changelog
- 1.0.0 (2026-12-04): semente.
