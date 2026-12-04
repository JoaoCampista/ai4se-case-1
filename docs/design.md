# Design que acompanha a implementação

Há três coisas diferentes: spec descreve comportamento; design.md liga estados a decisões e evidências visuais; .specs/design-system registra convenções de engenharia verificáveis. Biblioteca visual e tokens têm fonte própria escolhida pelo projeto.

Copie design.md junto da feature. Se não existe UI, marque applicable: false e justifique. Se existe, mapeie cada estado e variante relevante, inclusive erro, vazio, carregamento, recuperação e acessibilidade. Plataforma/tema/idioma são dimensões da tabela, não pastas obrigatórias.

A referência pode ser Figma, outro editor ou artefato local versionado. Use links de frames específicos e a versão da spec lida. Não trate captura sem versão como verdade permanente. Para cada componente, registre qual implementação existente o representa e quais tokens consome.

Antes de codificar, registre divergências: comportamento/texto segue a spec; aparência segue a referência visual aceita. Se as duas não explicam uma decisão relevante, registre lacuna e resolva com o responsável; não invente comportamento.

Antes de concluir, construa, execute e inspecione as imagens. Salve em docs/images/F-ID-estado-variante.png ou no armazenamento de evidência escolhido pelo time, com link persistente, commit, resultado, revisor e data. Não coloque credenciais ou dados de clientes nos prints. Confira que a imagem mostra o estado e build certos.

Uma árvore de acessibilidade ou screenshot não prova teclado, foco durante transições ou leitor de tela. Execute os testes interativos previstos e declare o que não foi verificado. Uma task pode estar implementada e continuar pendente de validação visual.

Previews reproduzíveis usam dados fictícios e estado injetado, sem depender de rede ou operação assíncrona para chegar à tela certa. Separe recomendações de plataforma das regras normativas do produto e marque fonte, versão e incerteza. O comando /design-review orienta essa conferência; adaptadores específicos seguem docs/templates/stack-adapter.md.

## Ferramenta de desenho deste projeto: Figma

A ferramenta de desenho do case é o **Figma** (telas) e o **FigJam** (diagramas de arquitetura). É por ela que os subagentes `design` e `arquiteto` trabalham quando o harness avisa que a tela ou a arquitetura mudou.

- **Arquivo do case:** a definir pelo mantenedor. Cole aqui o link do arquivo do Figma com as telas e o do FigJam com a arquitetura; sem o link, o subagente registra a referência só no design.md, com as capturas.
- **Identidade visual:** a do CEIA (o Design System do CEIA no Figma é a fonte de cores, tipografia e componentes). Tokens entram no código por decisão registrada, não por cópia solta.
- **Acesso do agente:** as ferramentas do Figma chegam pelo conector ou plugin do Figma ligado no Claude Code de quem conduz. Os subagentes as carregam por ToolSearch. Se o conector não estiver ligado, o subagente diz isso no relatório e não inventa a tela.

Como o harness e o Figma se encontram:

1. Os caminhos de tela (`apps/web/src`, `apps/web/index.html`) e de arquitetura (`apps/api/src`, `packages/contract/src`, os manifestos) estão em `.claude/harness.json` (roles).
2. Quando esses caminhos mudam depois do último pedido ao subagente, o fim do turno avisa ("MUDOU sem o design", "MUDOU sem o arquiteto") e o lembrete volta a cada pedido e a cada sessão. Por padrão é aviso; para travar o fim do turno, declare `"modes": {"papeis": "bloqueia"}`.
3. A sessão principal chama o subagente (`design` ou `arquiteto`) com o F-ID, os caminhos e o que mudou. Ele iguala o Figma ou o FigJam ao que foi construído, ou devolve a lista de diferenças, e a marca avança.

O harness não lê o Figma: ele compara caminhos e marcas no Git. Quem confere o desenho é o subagente, e o "aprovado" visual continua sendo de uma pessoa.

