---
id: F-SETUP-V1
kind: feature_spec
title: Esqueleto do monorepo TypeScript — contrato, servidor, front, testes, lint e fronteiras
parent: PROD-001
version: 0.1.0
status: in_review
risk_tier: limited
owners: [joaocampista]
deps: []
related_adrs: [ADR-002]
last_updated: 2026-12-04
spec_hash: pending
status_history:
  - { version: 0.1.0, status: in_review, date: 2026-12-04, note: "G1 pré-autorizado pelo pedido do mantenedor em 2026-12-04: 'depois crie o repo ai4s2-case1 com o conteudo do sdlc template, ja pronto para poder rodar o case'; libera a implementação do esqueleto, não é aceite final" }
---

# F-SETUP-V1 — Esqueleto do case

> Spec de uma página. O case precisa começar de um repositório que sobe em minutos e já tem os controles ligados,
> para que o encontro gaste o tempo na feature, não na montagem.

## WHAT/HOW
### WHAT
Quem clona o repositório instala as dependências com um comando, sobe o servidor e o front, e vê na tela se o servidor está no ar. `make check` confere specs, tipos, lint, fronteiras e testes de uma vez.
### HOW
Stack e alternativas na ADR-002. O contrato (`packages/contract`) é a fonte única de rotas e formatos; o servidor é uma função (`createApp`) testada sem porta fixa; o front recebe o cliente HTTP por parâmetro e valida a resposta. As fronteiras entre front, servidor e contrato são regra de lint (DS-00). Sem banco. Sem ADR nova além da 002.

## Fatias
| Fatia | O que se vê | ACs |
|---|---|---|
| 1 | contrato, servidor e front com a rota de saúde, cada um com teste | AC-1, AC-2, AC-3 |
| 2 | lint, fronteiras, convenções (DS-00, DS-06, DS-07), `make check` e CI | AC-4, AC-5 |
| 3 | harness configurado para a stack (papéis, pós-edição, travas, permissões) e roteiro do case | AC-6 |

## User Stories
- **US-1.** Como quem conduz o encontro, quero subir o projeto em minutos, para gastar o tempo na feature.
- **US-2.** Como quem assiste, quero ver o front falando com o servidor por um contrato, para entender a fronteira.

## Acceptance Criteria
- **AC-1.** O contrato aceita a saúde válida, recusa status desconhecido e campo ausente, e toda rota fica sob /api. @test:packages/contract/test/contract.test.ts
- **AC-2.** O servidor responde a saúde no formato do contrato e devolve 404 no formato único de erro para rota desconhecida. @test:apps/api/test/health.test.ts
- **AC-3.** A tela mostra carregando, depois servidor no ar; com falha do servidor ou resposta fora do contrato, mostra o erro em texto. @test:apps/web/src/App.test.tsx
- **AC-4.** O lint recusa o front que importa o servidor, o servidor que importa o front ou React, o contrato que importa os dois, e teste que usa a rede; cada workspace tem nome, typecheck e test conferidos. @test:scripts/tests/test_case.py
- **AC-5.** `make check` roda as conferências das specs e as do produto (tipos, lint, testes) e falha com instrução clara quando as dependências não estão instaladas. @test:scripts/tests/test_case.py
- **AC-6.** O harness está configurado para a stack: caminhos de tela e de arquitetura por papel, formatador e lint pós-edição, travas da junção e permissões de npm sem liberar tudo. @test:scripts/tests/test_case.py

## Risks
- Versão nova de ferramenta quebra o preparo: o lockfile fixa o que foi testado.
- O disparo dos hooks no cliente real não é provado pela suíte: o roteiro em docs/case.md começa pela sonda.

## Out of scope
- Feature de produto, banco de dados, autenticação e deploy.

## NFRs
Herdados da Constitution §3. Overrides: nenhum.

## NEEDS_CLARIFICATION
- nenhum
