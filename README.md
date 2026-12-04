# AI4SE · Case 1 — front React e servidor Node em TypeScript, ao vivo com SDD

Repositório do case do Grupo de Estudos AI4SE (CEIA/UFG e INF/UFG). Parte do [sdlc-template](https://github.com/JoaoCampista/sdlc-template): spec antes de código, harness de hooks do Claude Code e commit rastreável. O esqueleto já está pronto; a feature do encontro é especificada e construída ao vivo.

## Começar

Requer Node 22 ou mais novo, Git, jq, Python 3.9+ e Bash. `make` facilita os comandos.

```bash
git clone https://github.com/JoaoCampista/ai4se-case-1.git
cd ai4se-case-1
make install   # dependências do produto, pelo lockfile
make setup     # hooks do Git, índice das specs e marcas locais
make check     # specs, testes do método, tipos, lint, fronteiras e testes do produto
claude         # abra a sessão na raiz e confira o bloco "## Estado SDD"
```

Para ver o produto: `make dev-api` (servidor em http://localhost:3000) e, em outro terminal, `make dev-web` (front em http://localhost:5173). A tela mostra se o servidor está no ar.

O roteiro do encontro está em [docs/case.md](docs/case.md).

## O que já existe

| Caminho | O que é |
|---|---|
| packages/contract | Rotas e formatos (zod): a fonte única entre front e servidor |
| apps/api | Servidor Node com Express: `createApp` e a rota de saúde |
| apps/web | Front React com Vite: tela de saúde com carregando, pronto e erro |
| .specs/ | Produto (PROD-001), stack (ADR-002), esqueleto (F-SETUP-V1) e convenções (DS-00, DS-06, DS-07) |
| .claude/harness.json | O que é deste projeto: caminhos de tela e de arquitetura, formatador e lint pós-edição, travas da junção |
| eslint.config.js | Lint e as fronteiras: o front não importa o servidor, o servidor não importa o front, o contrato não importa ninguém |

## Método

### O que vem do template

| Caminho | Uso |
|---|---|
| .specs/features/_TEMPLATE/ | spec, plan, tasks, risks e **design.md** por estado |
| .specs/components/_TEMPLATE/ | Contratos internos com ciclo próprio |
| .specs/adr/ e constitution/ | Decisões e invariantes; stack continua em aberto |
| .specs/design-system/ | Convenções de engenharia com enforcement; não é biblioteca visual pronta |
| .specs/postmortems/ | Aprendizados com evidência, spec gap e pendências |
| .claude/hooks/ | Runner com registro de cada rodada, sessão, guards de edição e Bash, pós-edição, cobranças do Stop (drift, governança, papéis, infra; bloqueia ou avisa), adaptador pós-edição e guards de subagente |
| .claude/harness.json | O que é do projeto: caminhos de cada papel, raízes de IaC, travas da junção (vazio até o esqueleto) |
| .claude/rules/, skills/, agents/ | Regras por caminho, comandos de trabalho, os papéis (produto, design, arquiteto, juridico) e o revisor somente leitura |
| scripts/sdd/ | Índice determinístico, lint, drift, Git hooks que conferem stage/revisão enviada e tasks, relatório do harness, veredito do check, adaptador do Codex |
| scripts/tests/ | Regressões herméticas com repositórios temporários |
| docs/templates/ | Handoff e relatório de revisão reutilizáveis |

F-SDD-TOOLING-V1 é a spec das ferramentas distribuídas, não uma feature do seu produto; mantenha-a enquanto usar esse tooling. O PROD-001 ainda precisa do bootstrap. `.sdd/active-spec` e configurações locais são ignorados pelo Git.

## Uso diário

```bash
make doctor  # ambiente e instalação
make sdd     # depois de mudar specs: lint + gerar índice + drift
make check   # validação sem regenerar o que está sendo validado
```

Fluxo: `/spec-new` → contrato e decisões → implementação por AC → testes → revisão → `/postmortem`. UI tem design.md, referência por estado e evidência visual persistente. Specs passam de draft para in_review para implementar; approved é aceite final registrado.

Os hooks automáticos são configurados para Claude Code. Codex e outros clientes usam AGENTS.md, comandos e Git hooks; não presuma que carreguem .claude/settings.json. Guard Bash é uma ajuda ao processo, **não uma sandbox**.

## Guias

- [Adoção e atualização de projetos existentes](docs/adoption.md)
- [Práticas encontradas: origem, generalização e limites](docs/learned-practices.md)
- [Hooks: cobertura, configuração, teste de disparo e limitações](docs/hooks.md)
- [O time: papéis, subagentes e auditor](docs/team.md)
- [Time paralelo: pedido de uma frente e riscos](docs/parallel-team.md)
- [Design, estados e evidências](docs/design.md)
- [Padrões opcionais por tipo de projeto](docs/optional-patterns.md)

A CI executa make check em Linux e macOS. Ela valida o template; cada produto acrescenta build, testes e integração próprios. Verificação estrutural ou hash consistente não prova que todas as ACs foram implementadas.
