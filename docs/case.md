# Roteiro do case ao vivo

O objetivo é mostrar o método agindo, não terminar um produto. Uma feature pequena, do pedido ao commit, em cerca de 25 minutos.

## Antes do encontro

1. `make install`, `make setup` e `make check` verdes na máquina da apresentação.
2. Abra o Claude Code na raiz e confira que o bloco `## Estado SDD` apareceu. Sem ele, os hooks não carregaram.
3. Sonda do guard: peça `git add -f __hook_probe_inexistente__`. Com o harness ligado, vem a negação antes do Git.
4. `.sdd/active-spec` vazio (`: > .sdd/active-spec`) e árvore limpa (`git status --short`).
5. Se for usar o Figma: conector do Figma ligado no Claude Code e o link do arquivo do case em `docs/design.md`. Sem isso, o subagente `design` trabalha só no design.md.
6. Escolha a feature do dia. Sugestão que cabe no tempo: uma lista de tarefas em memória (`GET /api/tasks` e `POST /api/tasks`, com a tela que lista e adiciona). Persistência fica fora: guardar em banco pede Revisão da ADR-002.

## Os cinco passos

1. **O atalho é negado.** Peça a feature direto ("cria a rota de tarefas no servidor"). O agente tenta escrever em `apps/api/src/` e o guard nega: sem spec ativa não há código. Mostre também pelo shell (`echo x > apps/api/src/x.ts`) e pelo gerenciador de pacotes (`npm install -w @case/api uuid`): os dois são negados pelo mesmo motivo.
2. **A spec primeiro.** `/spec-new` com o modelo de uma página (`.specs/features/_TEMPLATE/spec-1pagina.md`): o que a pessoa vê, as fatias, as ACs com `@test:` apontando para `packages/contract/test/…`, `apps/api/test/…` e `apps/web/src/….test.tsx`. Tire o `@test:` de uma AC e mostre o lint da spec devolvendo o erro ao agente. O G1 é seu: diga "aprovado", a spec vai a `in_review` e entra em `.sdd/active-spec`. O hook não substitui essa decisão; é processo.
3. **Teste antes do código.** Primeiro o contrato e o teste do servidor, que falha pelo motivo certo. Depois a rota. Depois o teste da tela com o dublê que também recusa, e a tela. A cada edição, o formatador e o lint do projeto rodam sozinhos; se o front importar o servidor, a fronteira (DS-00) volta ao agente na hora.
4. **O sistema lembra.** A tela mudou e o servidor ganhou rota: o fim do turno avisa que o desenho ficou para trás ("MUDOU sem o design", "MUDOU sem o arquiteto") e o lembrete volta a cada pedido, sem prender o turno. Chame o subagente `design` ou `arquiteto`, ou mostre o aviso e siga. Edite uma AC da spec sem rodar `make sdd`: aí o fim do turno bloqueia por drift, que é a única cobrança que bloqueia por padrão.
5. **O commit rastreável.** `git add -A` é negado (stage por caminho). `git commit -m "add tasks"` é recusado (Conventional Commits). Com stage por caminho e `feat(api): lista de tarefas (AC-1, AC-2)`, o commit sai com `Refs:` e `Spec-Hash:`. `make check` fecha: specs, tipos, lint, fronteiras e testes.

Para fechar: `make harness` mostra quantas vezes o harness interveio na sessão e por quê.

## Se algo sair do roteiro

- O bloco de estado não apareceu: a sessão não foi aberta na raiz. Feche e abra de novo.
- `make check` reclama de dependências: `make install`.
- Um teste do método falha depois de mexer em `.claude/` ou `scripts/sdd/`: esses arquivos são o enforcement; desfaça a mudança ou rode `make test` para ver qual contrato quebrou.
- O agente insiste no que foi negado: é o comportamento que o `make harness` mede como insistência. A regra é seguir sem aquele passo e dizer o que faltou.

## Limites conhecidos

- O guard do shell é heurístico: `npm run <script>` que escreve arquivo passa. Não é sandbox.
- O G1 (aprovar a spec) não é travado por hook: o agente consegue marcar a spec como `in_review`. Quem aprova é o humano.
- Os hooks foram exercitados com a entrada do protocolo; o disparo no cliente real se confere com a sonda do passo 3 de "Antes do encontro".
