---
paths:
  - "apps/web/**"
---
# Ao mexer no front (apps/web)

- React 19 com Vite (ADR-002). O front fala com o servidor só por HTTP sob /api e pelo contrato: importe rotas e formatos de `@case/contract`, nunca de `apps/api` (DS-00 R1; o lint cobra).
- Toda resposta do servidor passa pelo esquema do contrato antes de virar estado (`apps/web/src/api.ts`).
- Cada estado da tela tem texto próprio em pt-BR: carregando, pronto, erro e vazio. Erro usa `role="alert"`; estado normal, `role="status"`.
- O componente recebe o cliente HTTP por parâmetro; o teste injeta um dublê que responde como o servidor, inclusive com erro e fora do contrato (DS-06). Teste nunca usa a rede.
- Teste ao lado do componente, `Nome.test.tsx` (DS-07 R3). Rode `npm test -w @case/web`.
- Tela nova ou mudada pede design.md na feature e a conferência visual (AGENTS.md, Regra 17): suba com `make dev-api` e `make dev-web` e olhe.
