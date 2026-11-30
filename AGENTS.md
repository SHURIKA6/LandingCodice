## 30/11/2026 — Pendências das subpáginas e correção do build

Pedido do dono: **“faça ai os bgl”** (as três pendências abaixo) e o conserto do build quebrado no commit `dbdd6d5`. Depois, com **“continue, commits e pushs tbm”**, autorizou registrar e enviar para `origin/main` (publica em produção) a correção do build e o trabalho de 29 e 30/11.

- **Build:** `proposal.topics` e `proposal.aside` estavam trocados em `landing.ts`; `topics` volta a ser título e texto, e `aside`, rótulo e valor.
- **Travessões:** saíram dos textos do site, títulos, textos alternativos, Markdown para agentes e `llms*.txt` (viraram vírgula, ponto, dois-pontos ou `|` nos títulos). Texto novo segue a mesma regra. Comentários de código e os estudos congelados não mudaram.
- **404:** usa a mesma moldura das subpáginas, sem o “Voltar para o início” repetido, com o botão “Voltar ao início” e as seções da home como caminhos.
- **Telefone:** em `/contact`, o número é texto, que se seleciona e copia; ao lado ficam os links “WhatsApp” e “GitHub” (com o número dentro do link, arrastar para selecionar abria o WhatsApp).
- **Revisão independente:** `HashArrival` ignora endereço malformado e não desfaz a rolagem feita antes de o script chegar; nas subpáginas, `scroll-padding-top` mantém o foco do teclado abaixo do header.
- **Junção com o trabalho acima:** `ClosingFoot.tsx` usa `FooterWord.tsx`. Com a equipe no fim da home, abrir `/#contato` direto parava antes, porque o Lenis limitava o salto à altura antiga; `scrollPageTo` chama `resize()` antes de mover.

## 30/11/2026 — Equipe antes do footer e abertura com proposta (prompt_reordenar_equipe_e_abertura_2026-11-30.json)

Pedido do dono executado sem commit/push: o visitante entende primeiro o que a empresa faz e propõe; a equipe (#a-gente) fecha a página logo antes do footer (#contato). Sem recolocar nada removido em 30/11/2026 (pausa, “Ver soluções”, stepper, “Conheça o que fazemos”) e com só 2 WhatsApps (flutuante + CTA).

- **Ordem (`page.tsx`):** `<Opening />` → `#servico` → `#trabalho` → `#pacote` → `#faq` → `<Hero />` → `#contato`. DOM confirmado via smoke (início 18982 < servico 22953 < trabalho 28567 < pacote 31358 < faq 36898 < equipe 44573 < contato 49736).
- **Navegação (`landing.ts`):** `Soluções → Por que sob medida → Começar → A gente` (+ `Contato` no mobile). Header e menu seguem a nova leitura.
- **Abertura (`opening.ts`, `Opening.tsx`):** eyebrow “Soluções digitais e tecnologia sob medida”; H1 “Sites, sistemas / e tecnologia / para crescer.” (acento na última linha); lede encorpada (improviso → presença, sistemas, suporte em MT, sem números falsos); faixa `opening-pillars` com 4 itens (`Sites profissionais`, `Sistemas sob medida`, `Consultoria técnica`, `Suporte e redes`) em grid 2 col, borda superior, dentro de 100svh no desktop. Escultura, cascata CSS e sem-CTA mantidos.
- **Costuras:** `#inicio` (paper) → `#servico` (ink) corte direto, sem CSS novo; `#faq` → `#a-gente` (paper/paper) com respiro existente (FAQ pb + Hero pt-80 desktop / pt-0 mobile); `#a-gente` → `#contato` (paper/blue) reaproveita o degradê do fechamento. `IntersectionObserver` do Three.js (400px) continua válido no fim da página. Comentário `OpeningCopyMotion` atualizado para `#inicio → #servico`.
- **Verificação 30/11:** `typecheck` ok, `build` ok, 57/57 testes ok. Smoke: nova ordem, nav na ordem, textos da proposta presentes, removidos ausentes. Resultados só no chat, sem artefatos em `docs/`.

## 30/11/2026 — Limpeza de UI, performance, arquitetura e refino (prompt_melhorias_2026-11-30.json)

Pedido do dono executado sem commit/push (push em `main` publica em produção): remover pausa da logo, link “Ver soluções”, stepper/barra da equipe e link “Conheça o que fazemos”; melhorar LCP/JS inicial; limpar código morto/duplicado; refinar UX, SEO e consistência, sem quebrar acessibilidade, fallback sem JS, movimento reduzido ou texto ampliado.

- **Abertura:** saiu `SculpturePause` + CSS `:has()` (`Opening.tsx`, `hero-sculpture.css`); saiu `.opening-actions`/`Ver soluções` (`Opening.tsx`) e `secondary` em `opening.ts`. Pausa automática via `prefers-reduced-motion`, `data-large-text` e `data-motion-paused` continua.
- **Equipe:** saíram `PortraitProgress` e `.hero-bottom`/“Conheça o que fazemos” (`Hero.tsx`), `projectArrowY`, `Arrow`, e CSS `.portrait-progress*`, `.hero-bottom`, `.hero-project-link`, `.hero-project-arrow` (`globals.css`, `mobile-hero.css`). Troca dos 4 sócios por scroll continua.
- **LCP:** `--join-time` 1.4s→1s e float 1.6s→1.2s (`opening.css`, `hero-sculpture.css`); `HeroSculpture.tsx` só monta as 4 partes quando `mode !== 'static'`, então reduced-motion/texto ampliado/sem JS baixa só o `rest`.
- **Three.js:** `Hero.tsx` importa `PortraitScene` via `IntersectionObserver` com `rootMargin 400px`, em vez de na hidratação.
- **Framer:** `SmoothExperience.tsx` envolve tudo em `<LazyMotion features={domAnimation} strict>` + `MotionConfig`; `m.*` substitui `motion.*` em `HeroSculpture`, `ServicePanels`, `MotionChapter`, `OpeningCopyMotion`, `OpeningBackdrop`, `PersonCard`, `ScrollFrame` e `Header`. Hooks continuam de `framer-motion`.
- **Retratos:** `fernando-web.webp` (22.160 bytes) e `eduardo-web.webp` (17.792) via FFmpeg libwebp q90, originais intactos, com `.webp.json` no padrão, apontados em `team.ts`.
- **Rodapé:** `MotionChapter.tsx` cacheia `left/width` das letras (`cacheLetterBoxes` em `update`/`resize`) e o `pointermove` não lê mais layout.
- **Morto:** `page.tsx` sem blocos comentados Corretor/Roger, pacote, `authorial-note` e `founders`, sem `ProjectStage`, `ScrollFrame`, `offer`, `corretor` e `roger`; `MotionChapter.tsx` sem `.package-grid`, `.package-details`, `--offer-progress` e `--inclusion-progress`; `globals.css` e `chapter-choreography.css` sem regras órfãs correspondentes (fallbacks `data-large-text` mantidos).
- **Texto ampliado:** novo `LargeTextManager.tsx` (montado em `SmoothExperience`) é o único dono de `data-large-text`; `Hero.tsx` lê via `useLargeText()` e só decide `storyFits`.
- **Wordmark:** novo `FooterWord.tsx` renderiza `.footer-letters/.footer-letter/.footer-letter-ink` em React; `MotionChapter.tsx` só consulta, sem `createElement/replaceWith`.
- **Fonte única:** novo `src/data/faq.ts` usado em `page.tsx`, JSON-LD e `agent-markdown.ts`; `mcp-handler.ts` e `agent-markdown.ts` importam `site.ts` (`../data/*.ts` para o teste Node) em vez de números hardcoded. Contagem pública mantida (2 no Markdown, 4 via API/MCP) até decisão do dono.
- **Serviços:** trilho desktop 500vh→400vh, crossfade 26/74→40/60; `STORY_SHARED` removida; `mobilePortraitMotion.ts` aceita `count` (padrão equipe) e `ServicePanels.tsx` passa `services.length`.
- **Leitura:** `#trabalho` mobile com filete entre itens, sem cards; `<details name="faq">` com `::details-content` + `interpolate-size` como progressive enhancement.
- **SEO/docs:** JSON-LD `Organization`+`ProfessionalService` unificados em `@graph` com `@id`; artefato de tool-call removido do fim de `docs/servicos-socios-2026-10-23/README.md`.
- **Não executado sem confirmar:** foto da equipe, `scope` da Consultoria, grafia Jose/José, 2 vs 4 contatos, manter/renomear `#pacote`, consolidação do histórico.
- **Verificação 30/11:** `typecheck` ok, `build` ok, 57/57 testes (`portrait-motion`, `mobile-portrait-motion`, `motion-visibility`, `opening-state`, `styles`, `api-contracts`, `agent-readiness`) ok. Resultados só no chat, sem artefatos em `docs/`.

## Documentação e QA — orientação vigente de 01/11/2026

Não salvar resultados de testes, relatórios de verificação, JSONs de execução, logs, capturas, miniaturas ou outros artefatos de QA em `docs/`, nem versioná-los em outro diretório. Informar os resultados somente no chat; se uma ferramenta precisar gerar arquivos temporários, usar a pasta temporária do sistema, fora do repositório. Esta orientação substitui as exigências históricas abaixo de registrar resultados e evidências em arquivos. Manter apenas a documentação técnica necessária, decisões de produto e fontes editáveis dos assets.

## Prévia de compartilhamento — execução autorizada em 01/11/2026

O plano aprovado substitui a captura de Roger nos metadados Open Graph e Twitter por uma composição própria da Codice: `/media/codice-share-v1.png`, PNG estático de 1200 × 630 px, com a marca textual atual, a frase “Sites e sistemas / sob medida.” e a escultura azul existente. Fonte editável e instruções de exportação no [registro desta entrega](docs/sharing-preview-2026-11-01/README.md).

O ajuste de recorte autorizado posteriormente com **“CLARO”** usa `/media/codice-share-v2.png`, mantendo 1200 × 630 px e a primeira arte preservada. Marca, escultura e frase ficam centralizadas dentro do quadrado central de 630 px, para acomodar miniaturas que cortam as laterais. Não criar rotas novas nem alterar a URL canônica para esse ajuste.

**Escolha vigente, explicitamente esclarecida pelo usuário: v1.** Usar a composição lateral de `/media/codice-share-v1.png`, com marca/texto à esquerda e escultura à direita, no endereço original, com ou sem barra final. A composição central v2 permanece histórica. `card.html` representa a v1. Não inferir a escolha da arte a partir dos parâmetros dos links ou de prévias antigas; não afirmar a causa da diferença entre URLs sem evidência, nem tratar a publicação no servidor como confirmação da prévia no aplicativo.

Compatibilidade de imagem: requisições ao antigo endereço público `/media/codice-share-v2.png` são redirecionadas temporariamente para a v1. O arquivo original da composição central permanece intacto no repositório e no histórico. Essa regra não altera a URL da página nem os assets de portfólio.

Conforme o plano aprovado, usar o checkout atual em `main`, sem nova branch/worktree. O fechamento inicial foi local; em 01/11/2026, o usuário pediu **“faça commit e push”**, autorizando registrar e enviar esta entrega para `origin/main`. Essa autorização substitui o limite inicial de não versionar esta alteração; o pedido de versionamento de 21/10 abaixo pertence à entrega daquela data. Verificar metadados por smoke HTTP e navegador, além dos checks aplicáveis, informando resultados somente no chat. Preservar os assets originais, a experiência e todo o histórico documental.

## 29/11/2026 — Subpáginas de leitura e ajustes da revisão de interface

Depois da revisão com a skill `web-design-guidelines` da Vercel, o dono autorizou aplicar o proposto com **“bora entt”**.

- **Subpáginas com o visual do site**, depois do pedido **“agr aplique o visual do site nas subpastas usando minhas skills”** (lido como as cinco subpáginas; os estudos congelados não mudam). `/about`, `/contact`, `/developers`, `/docs` e `/privacy` usam `src/components/Subpage.tsx`: o cabeçalho da home (links levam às seções dela), título e primeiro parágrafo no campo escuro, conteúdo na folha arredondada, o fechamento azul com a palavra “codice” e o botão flutuante. Só o título e o primeiro parágrafo têm entrada; o texto de leitura fica parado. `/about` mostra os quatro retratos, `/contact` junta retrato e contatos (`TeamList.tsx`), e `/docs` e `/developers` listam os recursos em linhas com fios (`LinkRows.tsx`), com nome e descrição separados, sem o travessão entre eles. As demais palavras não mudaram. Sem rótulos acima dos títulos.
- **Compartilhado com a home:** a palavra e o colofão vêm de `ClosingFoot.tsx`; `Header` ganhou `away`, e `MotionChapter`, `settle="end"` para um último capítulo mais baixo que a tela.
- **Dois defeitos antigos da home, expostos pelos links novos:** no desktop, as letras animadas cobriam os links do colofão (agora em camada própria); abrir `/#trabalho` de outro endereço parava longe da seção, porque os palcos crescem depois da hidratação (`HashArrival.tsx` realinha por até 2,5 s ou até o primeiro toque, tecla ou roda; recarregar e voltar não mudam).
- **Ajustes:** `touch-action: manipulation` em links, botões, `summary` e `label`; `translate="no"` nos nomes das pessoas, na marca do 404 e nos `<code>`; espaço não separável em “Jose Vitor” nos parágrafos; dois espaços que faltavam em `/docs` e `/developers`; o recuo do sublinhado de `.text-link` muda sem transição, como já acontecia dentro dos capítulos.
- **Fora, de propósito:** a animação do menu, o carregamento imediato dos retratos, o FAQ na URL, `overscroll-behavior` na página e as regras de texto próprias do inglês (maiúsculas em títulos e números em algarismos).

## 29/11/2026 — Node fixo e Speed Insights

Depois da auditoria `vercel-optimize` (limitada, sem Observability Plus), o dono autorizou com **“faça entt”** as duas mudanças propostas.

- **Node:** `engines.node` passou de `>=22.22.0` para `26.x`. A faixa aberta ignorava a versão configurada na Vercel e subiria sozinha de versão principal.
- **Speed Insights:** `@vercel/speed-insights` 2.1.1, versão fixa, com `<SpeedInsights />` em `layout.tsx`. A página `/privacy` e a versão em Markdown dela descrevem a coleta; se a medição sair, ajustar as duas. No plano Hobby, a documentação consultada informa 10.000 eventos em 30 dias e só o Real Experience Score; não mudar de plano sem decisão do dono. Fora da Vercel, o script `/_vercel/speed-insights/script.js` não existe e responde 404 no build local.

## 28/11/2026 — Logo se junta na abertura

Pedido do dono: **“tem como fazer a nossa logo meio que aparecer da esquerda (prata) e direita (azul) e se juntarem?”**; escolhas: **“Longa, de fora da área”** e **“Ao abrir a página”**. Substitui a chegada `sculpture-arrive` da escultura.

- **Camadas:** `scripts/split-sculpture.mjs` separa `codice-sculpture-blue.png` em `codice-sculpture-blue-left-{360,680}.webp` (C prateado) e `-right-` (C azul). O corte é feito por máscara binária de cor, sem retoque nem IA, e cada arquivo tem seu `.webp.json`. Cada pixel vai para uma camada só, então as duas sobrepostas formam a arte. Onde um C passa na frente do outro, o de trás fica com um vão, visível durante o voo por escolha do dono. Dois Cs inteiros exigiriam arte nova, que fica para decisão dele.
- **Movimento** (`hero-sculpture.css`, `opening.css`), depois de **“quero eles saindo das bordas”**:
  - cada C parte a uma largura de tela de distância (±100vw) e entra pela borda em qualquer largura; a abertura corta o excesso;
  - o trajeto é um arco: o horizontal (`translate`, `--ease-out-quint`) e o vertical, giro e escala (`transform`, de ±40% de altura, ±40° e 0,85, com curva de entrada e saída) são animações separadas;
  - o encaixe dura 1,4 s a partir de 0,15 s, junto com o título, e a flutuação começa em 1,6 s;
  - a coluna de texto tem `z-[1]` (`OpeningCopyMotion.tsx`), e no desktop o C prateado passa por trás do título e do parágrafo;
  - o original fica oculto durante o voo e volta no quadro final, igual ao repouso.
- **Líquido** (**“nao tem como transformar eles em liquido???”**):
  - cada C voa em duas cópias empilhadas: uma líquida, que balança como gota (só `transform`), e a sólida;
  - a sólida aparece sobre a líquida entre 45% e 90% do encaixe, e a líquida some até o fim;
  - a cópia líquida é uma imagem pronta (`*-liquid-{360,680}.webp`, 30% maior que a letra, com `.webp.json`), gerada por `node scripts/split-sculpture.mjs --liquid`: ruído deslocando a letra e bordas de gota, renderizados pelo librsvg, sem retoque nem IA;
  - não usar filtro SVG na página: ao vivo, ele derrubou o desktop para ~30 fps, e o relógio do SVG só começa no `load`; com a imagem pronta, o custo é o mesmo de sem o efeito (~53–57 fps no build com GPU).
- **LCP:** a entrada pelas bordas tem custo. Medido em 28/11, em dev local: antes ~0,4 s; agora 0,63 s em 1440 px e ~1,8 s em 1024, 390 e 360 px, quando o original volta no fim do encaixe. As partes ficam opacas desde o primeiro quadro, porque, com opacidade animada desde zero, nenhuma conta no LCP.
- **Sem mudança:** sem JS, com movimento reduzido ou depois de foco na abertura (`data-interacted`), só o original aparece. O arco de scroll, o ponteiro, a pausa e a variante com foto (`.opening-mark`) continuam como antes.

## 28/11/2026 — Velocidade, SEO e acessibilidade

Pedido do dono: **“baixei umas skills do google, e nao sei qual é para otimizar o site, quando achar, use ela no nosso”**. O pacote `google/skills` não tem skill de otimização de site; escolhas dele: **“Juntar as duas”** (`modern-web-guidance`, do time do Chrome, com `impeccable/reference/optimize.md` e `antislop-ui/references/CORE-WEB-VITALS.md`) e **“Velocidade + SEO”**, sem mudar visual, textos ou movimento. A entrega foi fechada primeiro no computador; depois o dono pediu **“commit e pushs”**, autorizando enviar para `origin/main` (publica em produção).

- **Imagens:** o site usa derivados WebP, só redimensionados ou recodificados, cada um com um `<arquivo>.webp.json` ao lado (origem, bytes, hash e transformações). Originais e manifestos intactos. Retratos: `victor-web.webp` e `jose-vitor-web.webp` (o recorte em `globals.css` depende desse nome). Capturas: `/media/roger-shot.webp` substitui o PNG citado nos blocos anteriores, e a do NetPulse é WebP sem perdas. Escultura: larguras 360, 520 e 680 px em `srcSet`, com a de 800 px como `src`; se o espaço dela mudar, ajustar `sizes` em `HeroSculpture.tsx`. Uma imagem nova ou trocada ganha nome novo.
- **Cache:** `/brand`, `/team`, `/media` e `/services` com um dia e `stale-while-revalidate` de sete, sem `immutable`. O proxy não roda mais em arquivos com extensão.
- **SEO:** subpáginas usam `subpageMetadata` (`src/data/metadata.ts`), com título sem sufixo repetido e card de compartilhamento próprio, com a mesma imagem v1. O canonical da home fica em `page.tsx`; o layout não declara `canonical` nem `robots`, para o 404 sair só com `noindex`. O sitemap não declara mais `lastModified`.
- **Acessibilidade:** com a cena Three, os retratos HTML ficam transparentes (`opacity:0`), não ocultos, e mantêm o texto alternativo.
- **Next.js:** de 16.4.2 para 16.4.6, versão fixa, por falhas de gravidade moderada apontadas pelo `npm audit`; o dono autorizou com **“quero”**.
- **Medido e não adotado:** prioridade baixa no primeiro retrato não melhorou o carregamento. Ficaram fora, para decisão do dono: `LazyMotion`, adiar o Three.js, CSS embutido no HTML e o estilo das subpáginas.

## 28/11/2026 — Roger volta, no painel da Consultoria

Pedido do dono: **“sabe oq eu estou sentindo falta? da print do roger”**, na seção das soluções (a das frases); escolha: **“Roger na Consultoria”**. `/media/roger-shot.png` substitui, em `#servico`, o print do repositório no painel da Consultoria (`image` em `services.ts`), com recorte centralizado no palco do celular e imagem de volta ao sitemap. A Nexfort continua em “Site profissional”. O Roger continua sendo projeto demonstrativo, sem contrato. No mesmo dia, também em `#servico`: os links “Ver no GitHub” saíram do capítulo (comentados em `ServicePanels.tsx`), e o painel de software passou a usar a captura do site da Imobiliária Lucas Gobatto (`/media/corretor-site.webp`), com o link “Ver o site”.

## 28/11/2026 — Barra dos serviços acima do botão flutuante

Pedido do dono, com captura do celular: **“essas barras de progressos desalinhadas nao me agradam [...] faça com que elas subam e completem depois que fiquem acima do popup do wa”**. No palco de `#servico` no celular e no tablet em retrato, o stepper vai de uma borda à outra da coluna, logo acima do botão flutuante, em vez de parar antes dele (`service-panels.css`, `--float-clear`). A captura cede a altura necessária. O stepper das pessoas, que já era assim, não muda.

## 28/11/2026 — Corte limpo entre o processo e o FAQ

Proposta de corte sem efeito na passagem de `#pacote` para `#faq`, que têm o mesmo fundo claro, aceita pelo dono com **“use”**. Saíram os cantos arredondados e a linha azul ligados ao scroll, em todas as larguras e modos. A passagem para `#contato` continua com o degradê suave.

## 28/11/2026 — “Por que sob medida” como folha arredondada

Pedido do dono, com captura do celular: **“tem outras opções para mudar essa passagem?”**, na passagem dos serviços (`#servico`) para `#trabalho`; entre quatro opções, **“vamos na 2”** (folha arredondada). A seção clara sobe sobre o campo escuro com os cantos superiores redondos (32 a 48 px), em todas as larguras e modos, só em CSS (`chapter-choreography.css`). Os serviços ganham no pé a mesma altura que a folha cobre. Nessa passagem saíram a faixa clara, a linha azul e o raio ligado ao scroll.

## 28/11/2026 — Passagem para o processo em degradê

Pedido do dono, com captura do celular: **“essa transição ali esta estranha, vamos mudar ela”**, na passagem de “Por que sob medida” (`#trabalho`) para o processo (`#pacote`). Aplicado o mesmo degradê suave do fechamento: o azul-claro se dissolve no claro, em todas as larguras e modos, só em CSS (`chapter-choreography.css`). Nessa passagem saíram os cantos arredondados, a faixa diagonal e a linha azul ligadas ao scroll; as demais passagens e a linha de progresso do processo não mudam.

## 28/11/2026 — Passagem do fechamento em degradê

Pedido do dono: **“essa parte do footer que é escuro está com uma transiçao de cor muito seca”**, e a escolha **“Degradê suave”**. A passagem azul-escura de `#contato` continua deslizando com o scroll, mas perdeu o recorte reto: dissolve para baixo e na borda inclinada (`chapter-choreography.css`), e a faixa clara de 32 px do topo segue a mesma regra. O degradê tem essa função de transição; as passagens dos outros capítulos e os fallbacks não mudam.

## 28/11/2026 — Palavra “codice” alinhada no fechamento

Pedido do dono, com captura do desktop: **“vamos alinhar esse codice, estou achando esse footer com muito espaço vazio”**. A partir de 1024 px, a palavra vai de uma borda à outra do shell, alinhada pelo desenho das letras à linha e ao botão (`chapter-choreography.css`). Isso substitui o teto de 240 px de “Escala no desktop”. Em janelas baixas ela diminui para o fechamento caber em uma tela. Com 1360 px ou mais, o © encosta na borda direita do shell, já fora do alcance do botão flutuante. Celular e tablet não mudam.

## 28/11/2026 — Entrada de títulos, labels e textos

Pedido do dono: **“adapte nosso projeto com isso aqui”**, com um padrão de entrada em CSS no compositor (só `opacity` e `transform`), e depois **“revise as alterações, e aumente as transições”**. Decisões: os palcos de pessoas e serviços ficam como estão; sai só o movimento de texto ligado ao scroll. Este bloco prevalece sobre os anteriores no que trata, inclusive sobre “CTA da abertura visível desde o início” (05/11) e sobre os títulos por linhas em máscara (20/10 e 21/10).

- **Tokens** (`globals.css`): `--ease-out-quint` no `@theme`; em `:root`, depois do “aumente as transições”, `--enter-rise: clamp(48px, 8svh, 80px)`, `--enter-slide: clamp(96px, 10vw, 160px)`, `--enter-duration: 1200ms` e `--enter-stagger: 120ms` (eram 24 px, 48 px, 900 ms e 80 ms). Com movimento reduzido: só opacidade, 500 ms e 40 ms.
- **Uma keyframe só** (`enter`), com o ponto de partida em `--enter-x` e `--enter-y`. Largura, texto ampliado e movimento reduzido mudam só esse ponto, nunca a animação: cruzar 64rem, a marca de texto ampliado na hidratação ou a preferência trocada ao vivo não repetem a abertura.
- **Abertura:** `.hero-fade` no eyebrow, no parágrafo e no bloco do link; `.hero-line` em cada linha do H1, sem máscara. A ordem vem de `--i` inline, a partir de 150 ms. Só CSS, sem esperar JS: sobe no celular; a partir de 64rem, entra da esquerda. A escultura mantém a chegada própria, e `data-interacted` encerra a sequência também com movimento reduzido.
- **Capítulos:** `Reveal.tsx` (`from="left" | "right"`) marca `data-reveal`; `revealItem(i)` marca cada parágrafo, item de lista, pergunta ou ação; títulos têm `data-reveal-title` e uma `.reveal-line` por linha, sem máscara. O HTML do servidor mostra tudo: sem JS, com hidratação lenta ou ao chegar por âncora, nada fica esperando. Depois da hidratação, um bloco ainda abaixo da tela recebe `data-reveal-armed` e espera do seu lado; `data-revealed` vem uma vez, com o topo do bloco a 78% da tela, se ele ficar acima dela ou ao receber foco, e o foco mostra o controle na hora. No desktop, o bloco da direita espera dois passos (`--enter-lag: 2`), para o título chegar primeiro. O botão do contato entra como passo 1, dentro de um `div`, para manter as transições de hover dele.
- **FAQ:** a resposta aberta entra com `faq-in` (480 ms, −12 px).
- **Saiu:** os títulos inclinados e os textos deslizando com o scroll, as entradas WAAPI de `MotionChapter` e o movimento de números e textos do processo; na revisão, também o script inline `data-js` de `layout.tsx` e o prazo de 4 s. **Ficam:** cantos, faixas entre capítulos, linha de progresso do processo, letras de “codice”, saída da abertura no scroll e os dois palcos.
- `#conteudo` tem `overflow-x: clip`, para o deslocamento lateral não criar rolagem horizontal sem quebrar os `sticky`. No palco de serviços do desktop, o título só existe para leitores de tela e fica sempre no estado final.

## 28/11/2026 — Estilos em Tailwind

Pedido do dono: **“o tailwind nao ta sendo usado”**, com migração por subagentes. Refatoração sem mudança visual. Layout, espaçamento, tipografia e cor de header, botão flutuante, abertura, pessoas, “por que”, processo, FAQ, contato, rodapé, subpáginas e 404 passaram para utilitários nos componentes.

- Tokens em `@theme` (`globals.css`): cores do sistema, `font-heading`, `font-text`, `--spacing: 4px`; `hover:` vale também no toque. Estilos de elemento em `@layer base`; `.section-shell`, `.eyebrow`, `.button`, `.text-link`, `.brand-type` e as setas em `@layer components`.
- Estilo novo entra como utilitário. CSS fora de camada vence qualquer utilitário: usar só para estados de movimento, `data-*`, keyframes e seletores que utilitários não expressam bem.
- Continuam em CSS os palcos e a coreografia (incluindo `service-panels.css`, `mobile-hero.css`, `chapter-choreography.css`, `interaction-motion.css`) e as regras dos blocos comentados.
- Os nomes de classe antigos permanecem nos elementos: scripts, testes e o CSS restante dependem deles.

## 28/11/2026 — Uma seção, uma tela; um contato no fim e um botão flutuante

Revisão do dono registrada em `prompt_ajustes_layout_2026-11-28.json`, seguida de **“tem algumas alterações que ficaram um lixo”** (avaliadas contra as skills globais de design: antislop, frontend-design, Impeccable e UI/UX Pro Max) e de **“vamos corrigir elas, e o footer no mobile tem muito espaço livre”**. Decisões: o bloco do pacote ficou num primeiro momento e saiu no mesmo dia (**“vamos remover essa parte msm”**); saem o “Vamos conversar” do header e o link “Conversar sobre um sistema”; no desktop saem da tela o título, o subtítulo e a fileira de nomes dos serviços. Este bloco prevalece sobre os anteriores no que trata.

- **Contato:** o WhatsApp fica só no CTA de `#contato` e no botão flutuante (`WhatsAppFloat.tsx`, `landing.contactHref`, link sem script, oculto com o menu aberto). Botões da abertura, do header e do pacote estão comentados, não apagados. `offer.ts` e as superfícies para máquinas não mudaram.
- **Pacote:** título, texto, captura do Roger e “O que vai com o seu site” estão comentados em `page.tsx`, não apagados. A seção `#pacote` (âncora mantida) é o processo, com `h2` próprio, e o link do serviço passou a ser “Como começar”. `offer.ts`, o FAQ e as superfícies para máquinas continuam descrevendo o pacote.
- **Uma seção, uma tela:** `#trabalho`, o processo, o FAQ e `#contato` têm pelo menos uma tela, começam sob o header e são compostos para ocupá-la. Só `min-height`: texto ampliado e FAQ aberto crescem sem corte. No celular (até 767 px), depois de **“tem outros gaps no site”**, `#trabalho`, o processo e o FAQ ficam com a altura do conteúdo e 48 px de respiro em cima e embaixo; a folga do header passa para a `scroll-margin-top` da âncora. O contato segue com a tela inteira, e o desktop não muda.
- **Escultura:** flutuação e giro contínuos, a única exceção a “sem loops” (21/10), com controle de pausa que funciona sem script; parada com movimento reduzido, texto ampliado ou aba oculta. Responde ao toque no celular.
- **Serviços:** no celular, título, captura, texto e stepper cabem no palco; a captura ocupa a sobra e mostra um recorte legível de cada imagem. Nome de 26 a 36 px em azul claro e frase de 20 a 28 px substituem, no palco, as faixas e o recorte 4:3 de 06/11. No desktop, cada parada é captura e texto alinhados ao shell; o H2 permanece para leitores de tela.
- **Revisão de design:** sem rótulos acima dos títulos, exceto o da abertura (posicionamento de 05/11). “Por que sob medida” são quatro frases corridas, sem numeração, porque não são uma sequência; a numeração fica só no processo. FAQ em duas colunas no desktop. A palavra “codice” ocupa a largura do shell, salvo em telas baixas. No celular, o fechamento é um cartaz sem faixa vazia, com endereço e © ao lado do botão flutuante e os links sem setas. Contraste do destaque no fundo escuro corrigido com `#a4b2ff`.
- **Escala no desktop** (**“as seções no desktop estão ridiculamente grandes”**): medida de 1200 px para capítulos e header, títulos até 52 px (abertura até 96 px, nomes até 84 px, fechamento até 72 px), palavra “codice” até 240 px; isso substitui a largura total da palavra citada acima. A nota “A experiência visual da Codice é autoral…” está comentada em `page.tsx`.
- **Skills em trabalho de interface:** ler as skills globais do dono em `~/.agents/skills/` antes de desenhar, não depois.

## 06/11/2026 — Logo centralizada no celular e “Os combinados” em teste

Pedido do dono: **“centralize a nossa logo no mobile.”** e **“retire a parte da landing ‘O combinado’ pode apenas comentar, para teste, mas acha desnecessária essa parte.”** Abaixo de 1024 px (uma coluna), a escultura azul da abertura fica centralizada; com a foto da equipe, a marca da coluna de texto também. Título, frase e botões continuam alinhados à esquerda, e o desktop não muda. O bloco “Os combinados” (`.package-conditions` em `#pacote`) está comentado em `src/app/page.tsx`, não apagado: remover de vez ou restaurar só por decisão do dono. `offer.conditions` e as superfícies para máquinas não mudaram.

## 06/11/2026 — Serviços no celular como as fotos

Pedido do dono: **“Em tela de smartphone a parte das frases marcante estão feias, e muito pequenas, faça como se fosse a transição de nossas fotos. trocando junto com o scroll.”** A decisão autoriza um palco fixo novo só para `#servico` em celular e tablet em retrato, e prevalece, nesse ponto, sobre “sem novos palcos fixos” do bloco de 05/11.

- **Palco:** em `mobile-story` (até 1023 px, retrato, altura de pelo menos 560 px), `#servico` vira um trilho de 300svh com o palco fixo sob o header, uma parada de leitura por serviço. A captura viaja como um retrato; nome, frase, assinatura, escopo e link viajam como um nome, cada um na sua máscara. A função é a mesma das pessoas (`getMobileStoryFrame`, `mobilePortraitMotion.ts`, sem alteração) e só vale enquanto houver quatro serviços para quatro pessoas. Um stepper de quatro paradas fica no pé, e o fechamento vem logo depois do palco, na leitura normal.
- **Tipografia e captura:** no palco, nome do serviço de 28 a 42 px, frase em tinta de 24 a 36 px e captura 4:3, com o mesmo recorte do repositório, só em CSS.
- **Volta à lista:** em paisagem ou altura baixa (`mobile-flow`), com movimento reduzido, texto ampliado ou sem JavaScript, e sempre que captura e palavras não couberem na composição. Na lista do celular, a captura ocupa a largura da coluna e a frase vem em tinta.
- **Teclado:** igual ao desktop. O foco visível traz a sua parada na hora, o clique não move a página, o foco é liberado se a parada for rolada para longe e só a parada ativa recebe ponteiro.
- **Desktop:** o palco de 500vh e o fade-through não mudam.

## 06/11/2026 — Projetos com o texto ao lado da captura

Pedido do dono: **“Texto acima da foto = ruim; Texto ao lado da foto = bom. Se ajustar o do corretor fica top fazendo um dropdown de cada lado. Tente deixar os labels no mesmo padrão. Nos dois exemplos de projeto.”** “Um de cada lado” foi lido como lados alternados. Este bloco prevalece sobre a ordem do Corretor do bloco de 05/11 (título “Site e sistema imobiliário” acima das capturas).

- **Composição:** a partir de 768 px, cada projeto é uma linha `.case` com o texto e a captura lado a lado. O Corretor fica com a captura e os botões de vista à esquerda e o texto à direita. O Roger fica com o texto à esquerda e a captura à direita. Até 767 px e com texto ampliado, os dois viram uma coluna, com o texto primeiro. O texto vem antes da captura no HTML e só o CSS troca os lados.
- **Mesmo padrão de rótulos:** eyebrow com a categoria de `site.ts` (“Site e sistema imobiliário”, “Presença digital para um negócio local”), nome do projeto como `h3` (“Corretor.”, “Roger / Estética / Automotiva.”), status, descrição, etiquetas e links. Cada projeto mantém só o que já era dele: a frase “Por fora, apresenta. Por dentro, organiza.” no Corretor e a ressalva de projeto demonstrativo no Roger. Os links do Corretor saíram de `ProjectStage` e passaram para o texto, ainda ocultos por `publicLinks: false`.
- **Sem mudança:** capturas, recortes, legendas, botões de vista, `ScrollFrame`, movimento e conteúdo comercial.
- **Ajustes da revisão (07/11/2026):**
  - O texto fica centralizado na altura da captura (`align-items:center`).
  - As duas molduras têm o mesmo acabamento (padding de 12 px, sombra e barra iguais). A partir de 1024 px, as duas usam o mesmo limite de largura por altura, de modo que cabem inteiras sob o header de 80 px e espelham uma à outra também em janelas baixas. Com texto ampliado, esse limite continua valendo e as duas começam na borda esquerda.
  - Os botões de vista ficam acima da captura em movimento (`.project-controls` posicionado), para o anel de foco nunca ficar coberto.
  - Em cada projeto, o texto fica em `.case-copy-text` e os links ficam fora dele. Assim, a entrada do texto do Corretor continua quando os links voltarem, e o texto do Roger segue sem entrada, como antes. Dar entrada aos dois, ou a nenhum, é decisão do dono.

## 05/11/2026 — Limpeza e soluções tecnológicas

Pedido do dono em 05/11/2026: **“Sabemos que eu quero demonstrar que nossa empresa trás soluções tecnológicas e digitais. Precisamos passar isso ao cliente. Está com coisas desnecessárias soltas na tela. Vamos tentar ajustar isso.”** Decisões vinculantes: imagem da abertura — **“Foto real da equipe”**, **“Vou enviar depois”**; escopo — **“O prompt deve pedir sim alterações”** (limpar e reescrever a mensagem, mantendo seções, identidade, pessoas, contatos e oferta); movimento — **“Manter como está”**. Este bloco prevalece sobre os anteriores no que trata; não houve commit nem push (push em `main` publica em produção na Vercel).

- **Abertura (`#inicio`).** Saíram a foto e o vídeo KAIRN Alpine 26 (e o `preconnect`/`preload` de outra origem), o pin “Sinop · MT”, o seletor de sócios (pontos, avanço de 4,5 s, anunciador, círculo, “02 / 04”), os blocos Corretor, “Sinop / 26” e “Projeto 01”, o card de história, a régua do botão, a fileira “Contato direto” e a tela `--k`. Ficou um bloco: eyebrow, H1 “Tecnologia / feita por / gente.” (com “gente.” azul sólido), frase “Sites e sistemas sob medida, consultoria e assistência técnica para negócios de Sinop e região.”, botão “Vamos conversar no WhatsApp” e link “Ver soluções” → `#servico`, visíveis desde o primeiro quadro, ao lado de um único visual. Sinop aparece uma vez, na frase. Nada da abertura vem de outra origem.
- **Visual e foto da equipe.** `openingPhoto` em `src/data/opening.ts` fica `null` até o dono enviar a foto; enquanto isso a escultura azul (decorativa, `alt=""`) é o visual, como no card v1 (texto à esquerda, escultura à direita; 160 px antes do texto no celular, 112 px em telas baixas). Sem foto de banco, imagem gerada, caixa vazia ou “em breve”. Com a foto: ela ocupa o espaço com `object-fit: cover` e o `objectPosition` dos dados, viaja dentro de uma moldura estável (`OpeningBackdrop`), e a escultura vai para a coluna de texto (128–176 px). Só o visual da abertura usa `fetchPriority="high"`. `openingVisual()` recusa foto de outra origem ou sem medidas.
- **Quando a foto chegar:** (1) salvar o arquivo exatamente como recebido, sem edição, em `public/team/equipe.<extensão original>`; (2) criar `public/team/equipe.json` com os campos de uma entrada de `public/team/manifest.json` — `id: "equipe"`, `name: "Equipe da Codice"`, `file`, `publicPath`, `sourceType: "user-attachment"`, `source` (nome original), `acquiredOn`, `retrievedAtUtc`, `authorization: "User-supplied attachment"`, `mimeType`, `format`, `width`, `height`, `bytes`, `sha256`, `originalBytesPreserved: true`, `transformations: []` — sem editar o `manifest.json`; (3) se o original passar de ~250 KB, gerar `public/team/equipe-web.webp` só redimensionando/recodificando (por exemplo, ffmpeg; sem recorte, retoque ou IA), registrar bytes, hash e transformações no mesmo JSON e apontar `openingPhoto.src` para ele; (4) preencher `openingPhoto` com alt “Equipe da Codice” e citar pessoas só se o dono confirmar quem aparece; (5) refazer a verificação completa.
- **Textos.** Título “Codice Web Design — Sites, sistemas e soluções digitais em Sinop, MT” e descrição nova em `landing.ts` (alimentam Open Graph, Twitter e JSON-LD; imagem v1 mantida). Mensagem neutra única (“Olá! Vim pelo site da Codice e quero conversar sobre um projeto.”) no header, na abertura, em `#contato` e em `/contact`; o botão do pacote mantém `offer.href`. Menu com uma lista só (“A gente”, “Soluções”, “Os projetos”, “Seu site”; no celular também “Contato”) e nota “Sites e sistemas sob medida em Sinop, MT.”. Serviços: H2 “Quatro soluções para o seu negócio.”, nome do serviço como `h3`, frase em `<p>`, assinatura com o nome completo, linhas de escopo só com fatos documentados (`services.ts`, campo opcional `scope`) e “Ver no GitHub”. Projetos: H2 “Sites e sistemas que já construímos.”; Corretor com título “Site e sistema imobiliário”. Pacote: eyebrow “Site profissional”, rótulo promovido e a frase de sistemas/automação movida de `#contato`. Contato: eyebrow “Pessoas. Ideias. Trabalho.”, sem “Contato direto”, sem seta no H2 e sem “↗” na palavra final. “Experiência e Sistemas” ganhou o acento em `team.ts`. Superfícies para máquinas (`/about`, `/docs`, `llms.txt`, markdown, MCP, OpenAPI, `/api`) dizem: o pacote é um site de uma página; software personalizado, consultoria e assistência técnica têm orçamento separado. Listas de contato dessas superfícies inalteradas.
- **Limpeza.** Sem contador “01 / 04” nem legenda nos retratos (um só indicador: o stepper), sem “Role para conhecer a gente” e sem segundo CTA no rodapé das pessoas; “Conheça o que fazemos” ↓ leva a `#servico`. Sistema de setas em `Arrow.tsx` (`external` ↗, `next` →, `down` ↓, `up` ↑) com a propriedade `rotate`; nada de seta em eyebrow, título, barra de navegador ou palavra final. Corretor: o demo e o repositório responderam 404 em 05/11/2026; as URLs continuam em `site.ts` com `publicLinks: false` e a página não renderiza esses dois links até voltarem. Roger sem rotação, recorte 1,6 e `<img>` 1440 × 900. Header alinhado às bordas das seções; menu móvel em folha de largura total, que fecha quando o foco sai dela e rola por conta própria (`data-lenis-prevent`); subpáginas com “Voltar para o início”. A captura de apresentação do Corretor carrega desde o início com prioridade baixa (antes vinha junto com o bloco da abertura), para o quadro nunca chegar vazio depois de um salto do menu.
- **Correções de movimento (únicas alterações permitidas além do que saiu com os elementos removidos).** Máscaras dos títulos com `.25em` vertical e `.1em` lateral, compensadas por margens negativas num título em coluna flex (sem colapso de margens), e fim da máscara duplicada do celular. Títulos dos capítulos com progresso próprio (`--chapter-title-entry`, fim em `start 45%`; antes seguiam `--chapter-entry`, fim em `start 20%`), em repouso antes de chegar ao meio da tela; passagens, costuras e raio 64→0 seguem em `start 20%`. Capturas de Corretor e Roger sem zoom nem deslocamento quando a moldura assenta (o percurso de leitura continua durante a viagem; moldura do Corretor cabe sob o header de 80 px). No palco de serviços, só a parada ativa recebe ponteiro; um controle alcançado pelo teclado (`:focus-visible`) traz sua parada de imediato pelo motor de rolagem (Lenis quando ativo), sem travessia animada nem duas paradas ao mesmo tempo; o clique do mouse não move a página; se o visitante rolar a parada focada para longe, o foco é liberado; com texto ampliado o palco volta ao fluxo. Botão e link da abertura não esperam a entrada; o fade do header ligado à abertura antiga saiu. Rolagem suave nativa só com JavaScript ativo (`html[data-scroll-engine]`): sem script, a âncora chega de imediato. Os retratos carregam já no HTML (os três últimos com prioridade baixa), para o palco móvel não alternar de fluxo para cena logo após a hidratação.
- **Correções de fatos antigos (os blocos abaixo continuam como histórico):** são quatro pessoas (Fernando Riad, Eduardo Gobatto, Victor Rafael e Jose Vitor), não três; Victor e Jose Vitor têm contatos em `site.ts` desde 22/10/2026; o preço não aparece na página desde 22/10/2026.
- **Em aberto com o dono (não implementar sem decisão):** palco de serviços (crossfade ou trilho menor que 500vh); palco das pessoas (pausas de leitura, molduras planas, posição depois dos serviços, serviço de cada pessoa no lugar do papel); passagens dos capítulos e viagem dos títulos no meio da rolagem; revelações discretas dos índices 01–07 e dos passos do processo; contatos (os quatro WhatsApps públicos ou só Fernando e Eduardo; links do GitHub em `#contato`); Corretor (URL de demonstração ativa e se `Corretor-web` pode ser público); linha de escopo da Consultoria; grafia “Jose” ou “José”; se “Web Design” fica no título; foto da equipe (seguir o procedimento acima).

## Development — vigente desde 20/10/2026: Pessoas em cena

O usuário aprovou a direção **Pessoas em cena** e autorizou explicitamente os retratos de Fernando Riad, Eduardo Gobatto e Victor Rafael. Este bloco prevalece sobre orientações anteriores que vedavam retratos ou definiam outra identidade visual. Manter **Next.js App Router + React + TypeScript + Tailwind CSS + Lenis + Framer Motion**, com **Three.js** como aprimoramento opcional da apresentação em desktop. Não reintroduzir Astro em `src/`.

Antes de alterar a experiência, consultar [PRODUCT.md](PRODUCT.md), [DESIGN.md](DESIGN.md), o [briefing atual](docs/pessoas-em-cena-2026-10-20/README.md) e a [verificação atual](docs/pessoas-em-cena-2026-10-20/verification.md). A entrega de 20/10 foi implementada e verificada localmente; esses resultados são uma baseline dessa versão, não evidência automática para alterações futuras.

### Coreografia da página inteira — execução autorizada em 21/10/2026

**Versionamento posterior ao QA:** o pedido **“Commit e push”** de 21/10 autorizou registrar e enviar esta entrega em `main` para `origin/main`. Os registros abaixo de ausência de commit/push pertencem ao fechamento local anterior. Preservar também as evidências de QA no versionamento, conforme o padrão existente do repositório; push não comprova homologação de deploy remoto.

O usuário pediu mais movimento com frontend-design, Impeccable e UI/UX Pro Max e autorizou o plano com **“Implement the proposed plan.”** A ampliação acrescenta trajetória da escultura, passagens de capítulos, movimento interno das capturas, processo e fechamento ligados ao scroll, além de interações/menu. Preservar Pessoas em cena, fotografias, dados comerciais, 300svh e modos de fallback. Não acrescentar palcos fixos ou loops ambiente. Código e QA desta alteração têm [registro próprio](docs/cinematic-motion-2026-10-21/README.md) e [verificação própria](docs/cinematic-motion-2026-10-21/verification.md), inicialmente em andamento; resultados anteriores são baseline histórica. Atualizar o estado somente a partir dos checks novos.

**Fechamento desta ampliação em 21/10:** QA local concluído no relatório próprio, com build/typecheck, 11 geometrias, smoke 16/16, motion 6/6, mobile 18/18 e coreografia 15/15 em cada motor. Revisão de código e 30 capturas concluída. Preservar também o cancelamento de fechamento pendente ao ocultar/trocar modo e a medição de texto do hero agendada fora da entrega de ResizeObserver. A suíte mobile aguarda pessoa/foto/nome legíveis antes de conferir geometria, sem depender somente de 140 ms fixos. As novas evidências não homologam aparelho físico ou publicações. Checkout `main`, alterações locais sem commit, push ou deploy.

### Escultura azul na abertura — execução autorizada em 21/10/2026

O usuário confirmou a escultura antiga dos dois Cs entrelaçados, pediu esmalte azul **`#2f4bff`** mantendo cromado e transparência, escolheu recolocá-la na abertura e autorizou o plano com **“Implement the proposed plan.”** A edição nativa por ImageGen criou variantes novas em `public/brand/codice-sculpture-blue.png` e `.webp`, com [manifesto](public/brand/codice-sculpture-blue.json); preservar também os originais verde/cromado e sua proveniência. A peça é decorativa e raster, sem novo modelo Three ou dependência.

O [registro da escultura azul](docs/blue-sculpture-2026-10-21/README.md) descreve a integração: três colunas no desktop, peça de 128–176 px entre título e descrição; 160 px antes do título no celular, 112 px em telas baixas; entrada finita de 850 ms e parallax até 24 px em camadas separadas. Preservar os retratos, 300svh, conteúdo, contatos, header/favicon, foco, reflow e fallback HTML/reduce. **QA local desta integração concluído em 21/10**, encerrando o estado inicial em execução, no [relatório próprio](docs/blue-sculpture-2026-10-21/verification.md): build/typecheck, 11 geometrias, layout 11/11, smoke 16/16, motion 6/6, mobile 18/18 em cada motor e revisão independente 13/13; os checks mobile anteriores abaixo não a aprovam automaticamente. Entrega versionada na branch `feat/pessoas-em-cena`, sem push ou deploy.

### Movimento mobile — execução autorizada em 21/10/2026

O **“gooo”** autorizou executar o [plano mobile](docs/superpowers/plans/2026-10-21-mobile-motion.md) após a escolha de palco cinematográfico. O código já inclui `mobile-story`: um trilho de **300svh**, introdução fora do sticky e uma única árvore HTML de pessoas; fotos e nomes atravessam camadas/máscaras em sentidos opostos, com indicador e repousos legíveis. `mobile-flow` mantém movimento local em landscape/altura abaixo de 560 px. O palco só é habilitado após as três fotos carregarem/decodificarem; demora ou falha conserva a apresentação em fluxo.

Esta execução **substitui a antiga neutralização das molduras no celular**: somente as mídias de Corretor e Roger acompanham o scroll; botões, descrições e links ficam na camada estável. Oferta, processo, contato, palavra final e menu recebem coreografias próprias. Modo de movimento (`static`, `mobile-story`, `mobile-flow`, `desktop`) e renderizador (`html`, `three`) são independentes; Three continua exclusivo do desktop elegível. Preferência reduzida ao vivo deve cancelar os efeitos e manter pessoa/foco. Fotografias, conteúdo, contatos, oferta, stack e duração desktop continuam protegidos.

Escopo, implementação e limites estão no [registro mobile](docs/mobile-motion-2026-10-21/README.md). A [verificação desta execução](docs/mobile-motion-2026-10-21/verification.md) concentra os resultados novos; não herdar aprovações dos blocos anteriores. **QA local encerrado em 21/10:** typecheck/build, 11 testes de geometria, smoke 16/16, motion 6/6, mobile 18/18 em Chromium e 18/18 em WebKit, mais QA complementar documentado. O registro inicialmente estava em andamento. Entrega versionada na branch `feat/pessoas-em-cena`, sem push ou deploy. O bloco de planejamento abaixo é histórico da etapa `/plan`, anterior à autorização.

Texto ampliado que exceda a composição retorna a `mobile-flow`, com header e conteúdo em reflow; não bloquear zoom para preservar o palco. Mudanças de modo sincronizam pessoa/indicador com a geometria, preservando a restauração nativa na hidratação inicial. Ao ocultar a aba, cancelar também entradas/transições CSS finitas. Manter essas correções e seus cenários. Aparelho físico, Safari/iOS e aceite estético do usuário não foram homologados automaticamente por esse QA.

### Histórico do planejamento mobile — 21/10/2026, antes da implementação

O usuário pediu `/plan` para movimento mobile muito mais intenso e escolheu uma cena fixa com retratos e nomes controlados pela rolagem. A [spec proposta](docs/superpowers/specs/2026-10-21-mobile-motion-design.md) e o [plano de implementação](docs/superpowers/plans/2026-10-21-mobile-motion.md) registram essa etapa. A antiga neutralização de molduras no telefone é um limite a substituir quando a implementação deste plano for autorizada. Não tratar a proposta como código entregue ou reutilizar os checks anteriores como QA do novo mobile. O palco desktop, fotos, conteúdo, contatos e preferência reduzida continuam protegidos.

### Ampliação de movimento — 20/10/2026

**Fechamento em 21/10/2026:** build e typecheck finais, seis testes de geometria, 16 cenários do smoke e seis cenários adicionais de motion passaram. Três tamanhos de notebook baixo também foram conferidos; revisão independente final de código e capturas aprovada. Evidências e limites em [verification.md](docs/pessoas-em-cena-2026-10-20/verification.md).

Após elogiar Pessoas em cena, o usuário pediu mais movimentos e transições, usando Lando Norris e KAIRN como referências. O **“pode seguir”** autorizou implementar a coreografia, sem substituir a direção ou ampliar o conteúdo comercial. Consultar também o [roteiro de movimento](docs/pessoas-em-cena-2026-10-20/motion.md).

A ampliação inclui título por linhas, nomes animados, indicador de três etapas, maior profundidade e ponteiro com mola no hero; `MotionChapter` para contornos e entradas finitas dos capítulos, processo e fechamento; `ScrollFrame` para acomodar Corretor e Roger em desktop; menu coordenado e catálogo com carregamento/decodificação antes do crossfade. Preservar a duração de 300svh, planos fotográficos paralelos, reset do ponteiro fora da tela/aba oculta, neutralização das molduras no celular, movimento reduzido ao vivo e conteúdo HTML visível antes dos aprimoramentos. Não ocultar um controle focado para aguardar uma animação.

Nesta ampliação, typecheck, build, seis testes de movimento e a nova execução dos 16 cenários do smoke passaram; revisão estática independente aprovada. O QA adicional de movimento, rede e toque tem seu estado final na verificação atual. Esses checks não apagam nem reaproveitam automaticamente os resultados da primeira entrega. Sem commit, push ou deploy nesta etapa.

### Contratos a preservar

- Pessoas: `src/data/team.ts`, na ordem Fernando Riad, Eduardo Gobatto e Victor Rafael. Não inferir funções, especialidades ou contatos. Fernando e Eduardo foram descritos como estudantes; essa informação não autoriza chamar Victor ou o grupo inteiro de estudantes.
- Fotografias: originais em `public/team/`, adquiridos dos perfis GitHub autorizados e do anexo de Victor. Preservar bytes, origem, MIME, dimensões e hashes de `public/team/manifest.json` e do [registro dos assets](docs/pessoas-em-cena-2026-10-20/assets.md). Não reconstruir rostos nem remover fundos.
- Contatos comerciais: apenas os originais de `siteContent.founders`, Fernando `5566999356646` e Eduardo `556684184488`. Não acrescentar dígitos por inferência ou criar contato para Victor.
- Oferta: `src/data/offer.ts` conserva o pacote aprovado e seus limites. Corretor é trabalho real; Roger é projeto demonstrativo, sem contrato ou resultado comercial comprovado.
- Cena: importar Three.js por um componente de cliente dinâmico, somente em desktop com largura a partir de 1024 px e sem movimento reduzido. Preservar HTML completo para celular, ausência de JavaScript, movimento reduzido e falha de WebGL. Manter foco visível em controles e conteúdo legível sem canvas.
- Identidade: base `#f7f9fc`, texto `#142033`, ação `#2f4bff`, campo suave `#dce5f3`; Bricolage Grotesque e Source Sans 3 servidas localmente com suas licenças.
- Preservação: não apagar estudos, prompts, fontes, licenças, capturas e archives. A versão anterior foi preservada em `docs/pessoas-em-cena-2026-10-20/archive/`. Atualizar a documentação existente sem eliminar seus registros anteriores.

### Servidor e verificações

Iniciar pelo gerenciador local: `npm run dev -- --background`. Usar `npm run dev -- status`, `npm run dev -- logs` e `npm run dev -- stop` para gerenciar o mesmo servidor. A prévia local usa `http://localhost:4321/`. Para acesso na rede, acrescentar `--lan`; sem essa opção, manter o servidor restrito à máquina.

Executar as verificações atuais e registrar seus resultados reais em `docs/pessoas-em-cena-2026-10-20/verification.md`:

```sh
npm run typecheck
npm run build
node --experimental-strip-types --test scripts/portrait-motion.test.mjs
node --experimental-strip-types --test scripts/mobile-portrait-motion.test.mjs
```

O QA de navegador deve cobrir desktop e celular, teclado, toque, movimento reduzido, ausência de JavaScript e falha da cena. Não descrever esses checks como concluídos antes de obter a evidência atual. Consultar a documentação oficial de [Next.js App Router](https://nextjs.org/docs/app), [componentes de servidor e cliente](https://nextjs.org/docs/app/getting-started/server-and-client-components) e [Three.js](https://threejs.org/docs/) antes de tarefas relacionadas.

## Histórico preservado — instruções anteriores à autorização de 20/10/2026

Os registros seguintes ficam preservados. A stack Next.js e o uso do gerenciador em background continuam válidos; identidade, escopo visual e resultados anteriores devem ser lidos à luz do contrato vigente acima.

## Development — vigente desde 19/10/2026

O usuário autorizou explicitamente substituir Astro por **Next.js App Router + React + TypeScript + Tailwind CSS + Lenis + Framer Motion**. Essa decisão substitui a orientação anterior de manter Astro. Não recriar a aplicação Astro nem tratar os registros antigos como a stack vigente.

Inicie o servidor em background pelo gerenciador local `scripts/dev.mjs`:

```sh
npm run dev -- --background
```

Gerencie o mesmo servidor com:

```sh
npm run dev -- status
npm run dev -- logs
npm run dev -- stop
```

Para expor o servidor na rede local, de modo que outros dispositivos no mesmo wifi alcancem a página, acrescente `--lan`:

```sh
npm run dev -- --background --lan
```

Com `--lan`, o Next.js escuta em `0.0.0.0` em vez de `127.0.0.1` e o gerenciador imprime os endereços alcançáveis, com o IP da rota padrão primeiro. Sem a flag, o servidor fica restrito à máquina. A flag vale para os modos dev e produção.

Valide a aplicação com `npm run typecheck` e `npm run build`. O App Router está em `src/app/`; a experiência interativa usa componentes React em `src/components/experience/`. A oferta e os contatos continuam em `src/data/offer.ts`, `src/data/landing.ts` e `src/data/site.ts`. `src/` contém apenas TypeScript e TSX; não reintroduzir componentes `.astro`, `src/pages/` ou `astro.config.mjs`.

Antes de alterar tarefas relacionadas, consulte a documentação oficial vigente:

- [Next.js App Router](https://nextjs.org/docs/app)
- [Layouts e páginas](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
- [Componentes de servidor e cliente](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [CSS e Tailwind](https://nextjs.org/docs/app/getting-started/css)
- [Metadados e imagens de compartilhamento](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)

As fontes Astro, configurações e documentação anteriores foram copiadas com hashes para `docs/next-lando-2026-10-19/archive/`. Em 19/10/2026 a árvore Astro foi removida de `src/` e o `astro.config.mjs` foi eliminado: a fonte histórica existe somente no archive, byte-idêntica e com SHA-256 conferido. Os estudos estão congelados como HTML/CSS/JS em `public/estudo/`, sem dependência de `/_astro/`; as rotas são resolvidas por rewrites e permanecem `noindex`, fora do sitemap. Não apagar o acervo, seus prompts, capturas ou licenças. A documentação da migração está em `docs/next-lando-2026-10-19/README.md`.

## Histórico preservado — desenvolvimento Astro, anterior à autorização de 19/10/2026

As instruções abaixo pertencem à aplicação Astro preservada. Não são o protocolo de desenvolvimento da nova aplicação Next.js. Os guias Astro continuam úteis apenas ao consultar ou reconstruir aquela fonte histórica.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
