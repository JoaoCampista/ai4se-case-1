---
id: TASKS-F-SETUP-V1
kind: tasks
title: Tarefas — F-SETUP-V1
parent: F-SETUP-V1
version: 0.1.0
status: in_review
last_updated: 2026-12-04
---

# Tarefas

| ID | Descrição | AC | Depende de | Arquivos / responsável | Status | Evidência executada |
|---|---|---|---|---|---|---|
| T-001 | Contrato: rotas, saúde e formato de erro | AC-1 | nenhuma | packages/contract · sessão principal | done | npm test (contract: 2 testes) |
| T-002 | Servidor: createApp, saúde e 404 no formato único | AC-2 | T-001 | apps/api · sessão principal | done | npm test (api: 2 testes); servidor subido e consultado na porta 3999 |
| T-003 | Front: tela de saúde com carregando, pronto e erro | AC-3 | T-001 | apps/web · sessão principal | done | npm test (web: 2 testes); vite build |
| T-004 | Lint, fronteiras, conferência dos workspaces e DS-00, DS-06, DS-07 | AC-4 | T-002, T-003 | eslint.config.js, scripts/check-workspaces.mjs, .specs/design-system · sessão principal | done | scripts/tests/test_case.py (sondas de fronteira) |
| T-005 | make check com o produto e CI com Node | AC-5 | T-004 | Makefile, .github/workflows/ci.yml · sessão principal | done | make check; scripts/tests/test_case.py |
| T-006 | Harness para a stack e roteiro do case | AC-6 | T-005 | .claude/harness.json, .claude/settings.json, .claude/rules, docs/case.md · sessão principal | done | scripts/tests/test_case.py; hooks exercitados com a entrada do protocolo, não no cliente real |
