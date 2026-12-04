---
id: ADR-002
kind: adr
title: Adotar TypeScript com React no front e Node no servidor, em monorepo npm workspaces
parent: PROD-001
version: 1.0.0
status: in_review
date: 2026-12-04
deciders: [joaocampista]
related: [CONST-001, F-SETUP-V1]
supersedes: []
amends: []
last_updated: 2026-12-04
---

# ADR-002 — Stack do case: TypeScript, React e Node

## Contexto
O case é programado ao vivo para uma turma de graduação e pós. O mantenedor definiu a stack em 2026-12-04: "minha ideia hoje, é fazer um case programando um front e back em typescript, com react e node, e fazer isso ao vivo usando o sdlc template". Ficaram em aberto as escolhas dentro dessa stack (framework do servidor, empacotador, testes, validação do contrato, gerenciador de pacotes). Elas precisam ser conhecidas da turma, subir em minutos e rodar sem serviço externo.

## Decisão
- Linguagem: TypeScript em modo estrito no front, no servidor e no contrato. Runtime: Node 22 ou mais novo.
- Monorepo com npm workspaces: `packages/contract`, `apps/api`, `apps/web`. Um `package-lock.json` na raiz.
- Servidor: Express 5. O app é uma função (`createApp`), e o processo que abre a porta fica separado.
- Front: React 19 com Vite. Em desenvolvimento, o Vite repassa `/api` ao servidor local.
- Contrato: zod em `packages/contract`; o front valida a resposta e o servidor tipa a saída pelo mesmo esquema.
- Testes: Vitest em todos os workspaces; supertest no servidor (sem porta fixa) e Testing Library com jsdom no front.
- Lint e formato: ESLint (com as fronteiras do DS-00) e Prettier.
- Persistência: nenhuma no esqueleto. A primeira feature que precisar guardar dado escolhe por Revisão desta ADR.

### Mecânica
Os workspaces consomem o contrato pelo código-fonte TypeScript (`exports` aponta para `src/index.ts`), sem etapa de build entre pacotes: o Vite e o tsx leem TypeScript direto. `npm run typecheck`, `npm run lint` e `npm test` na raiz rodam em todos os workspaces; `make check` chama os três depois das conferências das specs.

## Consequências
- Positivas: uma linguagem só; contrato compartilhado sem geração de código; suíte inteira em segundos; nada para instalar além do Node.
- Negativas / o que se PERDE (registro honesto): sem build do contrato, ele não pode ser publicado como pacote sem mudança; Express não valida entrada sozinho, a validação pelo contrato é responsabilidade de cada rota; sem banco, o estado some ao reiniciar o servidor.

## Alternativas consideradas
- Fastify ou Hono no servidor — rejeitadas para o case porque a turma conhece menos; a troca é barata enquanto houver uma rota.
- Next.js (front e servidor num projeto só) — rejeitada porque esconde a fronteira entre front e servidor, que o case quer mostrar.
- pnpm ou Bun como gerenciador — rejeitados para não pedir instalação extra na sala.
- Jest — rejeitado porque o Vitest usa a mesma configuração do Vite.
- Tipos TypeScript puros no contrato, sem zod — rejeitados porque o front precisa recusar em tempo de execução a resposta fora do formato.

## Riscos
- Versões novas das ferramentas podem mudar configuração entre o preparo e o encontro: o `package-lock.json` fixa o que foi testado; atualizar é uma Revisão.
- O guard Bash do método nega `npm install pacote` sem spec ativa (escreve o manifesto): dependência nova entra por spec, e isso é intencional.

## Fences contra regressão
`npm run lint` (ESLint com as fronteiras do DS-00 e `scripts/check-workspaces.mjs`), `npm run typecheck` e `npm test`, todos dentro de `make check`; os mesmos comandos como travas da junção em `.claude/harness.json`.

## Revisões
- 2026-12-04: decisão inicial. A stack (TypeScript, React, Node) é do mantenedor; as escolhas internas são proposta do integrador e ficam `in_review` até o G2 dele.
