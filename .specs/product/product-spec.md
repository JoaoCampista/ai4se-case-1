---
id: PROD-001
kind: product_spec
title: AI4SE Case 1 — aplicação web construída ao vivo com SDD
parent: CONST-001
version: 0.1.0
status: in_review
bootstrap: complete
risk_tier: limited
owners: [joaocampista]
last_updated: 2026-12-04
spec_hash: pending
status_history:
  - { version: 0.0.1, status: draft, date: 2026-09-05, note: "esqueleto; preenchido no Playbook Bootstrap a partir do case" }
  - { version: 0.1.0, status: in_review, date: 2026-12-04, note: "bootstrap do case; G0 pré-autorizado pelo pedido do mantenedor em 2026-12-04: 'minha ideia hoje, é fazer um case programando um front e back em typescript, com react e node, e fazer isso ao vivo usando o sdlc template' e 'depois crie o repo ai4s2-case1 com o conteudo do sdlc template, ja pronto para poder rodar o case'; o conteúdo do produto além do que ele disse é premissa registrada na seção 9, não aceite final" }
---

# PROD-001 — AI4SE Case 1

## 1. Visão
Uma aplicação web pequena, com front e servidor em TypeScript, construída ao vivo no Grupo de Estudos AI4SE (CEIA/UFG e INF/UFG) para mostrar o método: spec antes de código, teste antes do conserto, harness que impede o atalho e commit rastreável. O produto é o veículo; o que a turma leva é o jeito de trabalhar.

## 2. Públicos e jobs-to-be-done
- Quem assiste ao encontro: ver um agente de código trabalhar sob regras e entender o que cada controle impede.
- Quem conduz (liderança técnica do grupo): ter um repositório que sobe em minutos e aceita uma feature nova do pedido ao commit dentro do tempo do encontro.
- Quem clona depois: repetir o roteiro sozinho e entregar a própria feature por pull request.

## 3. Pilares
1. Uma feature pequena de ponta a ponta: contrato, servidor, tela e teste.
2. Todo controle do método aparece agindo (negação sem spec, lint da spec, lembrete de pendência, commit com Spec-Hash).
3. Nada depende de serviço externo, conta ou segredo: roda numa máquina com Node e Git.

## 4. Princípios de design
Tela simples e legível no projetor; cada estado (carregando, pronto, erro, vazio) tem texto próprio em pt-BR; acessível por papel e rótulo, que é como os testes a encontram.

## 5. Arquitetura (visão)
Monorepo npm workspaces (ADR-002): `packages/contract` (rotas e formatos, a fonte única), `apps/api` (Node com Express) e `apps/web` (React com Vite). O front fala com o servidor por HTTP sob `/api` e valida a resposta pelo contrato. Sem banco no esqueleto; persistência entra por ADR quando uma feature pedir. Fronteiras em DS-00.

## 6. Métricas norte (instrumentadas vs aspiracionais)
- Instrumentada: `make check` verde no commit; intervenções do harness por sessão (`make harness`).
- Aspiracional: uma feature pequena do pedido ao commit em até 25 minutos de encontro.

## 7. Roadmap (features F-*)
- F-SDD-TOOLING-V1 (in_review): o método distribuído pelo template; não é feature do produto.
- F-SETUP-V1 (in_review): esqueleto do monorepo, primeiro teste de cada parte, lint, fronteiras e CI.
- A primeira feature de produto é escolhida e especificada ao vivo, no encontro (spec de uma página).

## 8. Não-objetivos
Autenticação, dados pessoais, deploy, banco de dados e uso por pessoas de fora do grupo. Nada aqui é serviço em produção.

## 9. NEEDS_CLARIFICATION
- nenhum

Premissas registradas (do integrador, a confirmar pelo mantenedor quando quiser): Express no servidor, Vite no front, Vitest nos testes e zod no contrato (ADR-002, in_review); a feature do encontro fica em aberto de propósito.
