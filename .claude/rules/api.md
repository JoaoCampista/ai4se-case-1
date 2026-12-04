---
paths:
  - "apps/api/**"
---
# Ao mexer no servidor (apps/api)

- Node com Express 5 (ADR-002). O app é a função `createApp` (`src/app.ts`); só `src/server.ts` abre a porta (DS-00 R4).
- Rota nova: primeiro o caminho em `ROUTES` e o formato no contrato, depois a rota. A resposta é tipada pelo contrato.
- Entrada (corpo, parâmetro, query) é validada pelo esquema do contrato na borda; entrada inválida devolve 400 no formato único de erro.
- Erro sai sempre como `{ error: { code, message } }`, sem detalhe interno nem valor de credencial.
- Não importe o front nem React (DS-00 R2; o lint cobra).
- Teste em `test/`, `nome.test.ts`, com `request(createApp())`, sem porta fixa (DS-06). Rode `npm test -w @case/api`.
- Estado em memória some ao reiniciar: guardar dado de verdade pede Revisão da ADR-002.
