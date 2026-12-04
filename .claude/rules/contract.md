---
paths:
  - "packages/contract/**"
---
# Ao mexer no contrato (packages/contract)

- Fonte única de rotas e formatos (AGENTS.md, Regra 14). Mudar o contrato é mudar a spec antes.
- Só zod e TypeScript: não importe front, servidor nem módulo do Node (DS-00 R3; o lint cobra).
- Toda rota entra em `ROUTES` e começa com `/api/` (DS-07 R2; o teste do contrato percorre `ROUTES`).
- Para cada formato, exporte o esquema (`NomeSchema`) e o tipo (`Nome`).
- Teste em `test/`: um caso que aceita o válido e um que recusa o inválido, para cada esquema.
