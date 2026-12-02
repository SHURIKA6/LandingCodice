# CSS para Tailwind: análise e prompt de migração

Este arquivo é um prompt para quem vai analisar e migrar o CSS do projeto. Ele também registra as decisões já tomadas, para que não sejam refeitas sem motivo.

## 1. Contexto

- Stack: Next.js App Router, React, TypeScript, Tailwind CSS v4 (`@import 'tailwindcss' source('../')` em `src/app/globals.css`), Lenis e Framer Motion.
- Tokens de cor, fonte e espaçamento estão em `@theme` (`globals.css`). Use-os nas classes: `bg-paper`, `text-ink`, `text-blue`, `text-quiet`, `bg-mist`, `border-line`, `font-heading`.
- `@custom-variant hover (&:hover)` em `globals.css`: a variante `hover:` deste projeto não envolve a regra em `@media (hover: hover)`. Para isso, use uma variante arbitrária `[@media(hover:hover)]:` e confirme no build.
- CSS sem camada (fora de `@layer`) vence qualquer utilitário. Se uma regra migrada ainda existir fora de camada no mesmo elemento, ela sobrescreve a classe Tailwind.
- AGENTS.md: "Estilo novo entra como utilitário Tailwind. CSS fora de camada ... use só para estados de movimento, `data-*`, keyframes e seletores que utilitários não expressam bem." Esta é a regra de referência.
- Precedente: `opening.css` e `whatsapp-float.css` declaram no cabeçalho que layout e tipografia estão nos utilitários dos componentes, e que o CSS guarda movimento, estados e exceções.

## 2. Objetivo

Classificar cada regra de CSS em dois grupos e migrar o grupo "Tailwind" sem mudar aparência, comportamento, acessibilidade nem a ordem da cascata.

- **Tailwind:** layout estático (grid, flex, gap, padding), tipografia (inclusive `clamp()`), cor com tokens, breakpoints e estados que cabem em variantes: `data-[...]:`, `has-[...]:`, `motion-reduce:`, `motion-safe:`, variante arbitrária `[@media(hover:hover)]:` e uma variante customizada para `html[data-large-text]`, se a sintaxe funcionar na versão instalada.
- **CSS:** keyframes; transições e transformações que dependem de variáveis escritas por JS ou por item (`--i`, `--tilt`, `--chapter-entry`, `--project-pan-y`); seletores `:has()` que atravessam irmãos; `@supports`; `interpolate-size`; `::details-content`; `clip-path` e `mask-image` com variáveis; `<noscript>`; e regras globais de texto ampliado que atingem muitas classes.

## 3. Regras de execução

1. Trabalhe um arquivo por vez. Antes de migrar uma regra, procure com `grep` o seletor e os `data-*` que ela usa. Se o JavaScript ou outro CSS depender deles, não remova.
2. Não altere textos, conteúdo, dados, rotas nem a ordem das seções.
3. Não apague nem altere `scripts/*.test.mjs` sem ler o que eles verificam.
4. Não adicione dependências nem plugins de Tailwind.
5. Não faça commit nem push.
6. Não grave artefatos de QA (logs, capturas, relatórios) em `docs/` nem na raiz. Os resultados vão no chat.
7. Mudança mínima: não reformate código alheio.
8. Não deixe a mesma propriedade em um utilitário e numa regra CSS antiga. Ao migrar, remova a regra antiga no mesmo passo.
9. Se a classe arbitrária ficar ilegível (mais ou menos de seis valores encadeados), mantenha em CSS e registre o motivo na seção 7.

## 4. Como migrar uma regra

- `clamp()` e valores fluidos: `text-[clamp(...)]`, `w-[clamp(...)]`. Troque espaços por `_` dentro do valor.
- Variáveis do projeto: `var(--ink)` vira `text-ink`; `var(--mist)` vira `bg-mist`; `var(--line)` vira `border-line`.
- Estado por atributo: `.x[data-open="true"]` vira `data-[open=true]:`.
- Estado por descendente: `.a:has(.b[x])` vira `has-[.b[x]]:`.
- `prefers-reduced-motion: reduce` vira `motion-reduce:`; `no-preference` vira `motion-safe:`.
- Hover que deve respeitar `(hover: hover)`: `[@media(hover:hover)]:hover:...`, conferindo no build.
- Keyframes que não dependem de variável podem ir para `@theme` com `--animate-*`. Os que dependem de variável ficam em CSS.

## 5. Inventário

Contagem de linhas que contêm cada padrão (não é número de ocorrências). Gerado com `grep -c`.

| Arquivo | Linhas | @keyframes | @media | :has | data- | !important | var(-- |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `src/app/globals.css` | 296 | 7 | 21 | 3 | 39 | 5 | 51 |
| `src/components/experience/service-panels.css` | 278 | 0 | 5 | 0 | 51 | 0 | 31 |
| `src/components/experience/team-fan.css` | 338 | 0 | 7 | 1 | 14 | 1 | 30 |
| `src/components/experience/chapter-choreography.css` | 120 | 0 | 2 | 0 | 22 | 11 | 21 |
| `src/components/experience/interaction-motion.css` | 131 | 2 | 3 | 0 | 12 | 3 | 12 |
| `src/components/experience/hero-sculpture.css` | 65 | 8 | 2 | 0 | 4 | 2 | 0 |
| `src/components/experience/opening.css` | 73 | 0 | 8 | 1 | 12 | 3 | 2 |
| `src/components/experience/project-motion.css` | 59 | 0 | 2 | 0 | 11 | 4 | 2 |
| `src/components/experience/mobile-chapters.css` | 42 | 0 | 3 | 0 | 8 | 1 | 7 |
| `src/components/experience/whatsapp-float.css` | 9 | 1 | 1 | 1 | 0 | 0 | 0 |

## 6. Veredito inicial por arquivo (a validar pelo agente que executar)

| Arquivo | Veredito | Motivo |
| --- | --- | --- |
| `globals.css` | Parcial, `.section-heading` feito | `.section-heading` e suas faixas de largura estão em `@layer components` com `@apply`. Manter: padding e fundo dos capítulos (dependem de `:has()` do palco e de `.motion-chapter`), keyframes de entrada, `@supports`, `interpolate-size` do FAQ, `html:has(.reading-page)` e o bloco de texto ampliado enquanto não houver variante. |
| `service-panels.css` | Parcial, fluxo e tema feitos | Layout em fluxo, grid de duas colunas a partir de `sm`, tipografia com `clamp()`, cores do campo escuro e o stepper estão em utilitários de `ServicePanels.tsx`. Ficam em CSS os palcos `data-enhanced` e `data-stage="story"`, o foco dos links e o estado final do título no desktop. |
| `team-fan.css` | Manter em CSS | Ver seção 7. |
| `chapter-choreography.css` | Manter | Movimento ligado a `--chapter-entry` e `--letter-progress`; `clip-path`, `mask-image`, `container-type` e `cqw`. |
| `interaction-motion.css` | Manter | Transições de hover, setas e animação do menu. Migrar só `transition` simples, se valer a pena. |
| `mobile-chapters.css` | Manter | Estados de movimento e pseudo-elementos do processo. |
| `opening.css` | Manter o restante | Já dividido no próprio arquivo. |
| `project-motion.css` | Manter | Movimento escrito pelo JavaScript (`--project-pan-y`, `--browser-bar-y`). |
| `hero-sculpture.css` | Manter | Keyframes da escultura. |
| `whatsapp-float.css` | Manter | Já dividido; keyframe e `body:has(...)`. |

## 7. Decisões registradas

### `team-fan.css`: CSS é a melhor escolha

- O giro do cartão (`rotateY`), a centralização do cartão aberto (`translate(calc((1.5 - var(--i)) * (100% + var(--overlap))))`) e a inclinação do leque dependem de variáveis por item (`--i`, `--tilt`, `--rise`) combinadas em `calc()`. Em utilitários isso vira strings arbitrárias longas e difíceis de ler.
- Os vizinhos recuam com `:has(.team-card-slot[data-open="true"])`, um seletor que atravessa irmãos.
- O modo sem JavaScript depende de `<noscript><style>`, que utilitário não expressa.
- O AGENTS.md já aceita CSS para movimento, estado e `data-*`.
- A parte estática (grid, tipografia, cor) é pequena e está misturada com o movimento. Migrar só ela não compensa.
- Risco conhecido: o arquivo está fora de camada, então vence qualquer utilitário aplicado no mesmo elemento. Hoje não há utilitário nos mesmos elementos; se houver, a regra precisa ser revisada.

### `service-panels.css`: palcos fixos ficam em CSS

- Os palcos reescrevem muitas propriedades do mesmo elemento (`display`, `padding`, `border`, `gap`, tamanhos com `svh`). Em utilitários, a ordem entre `sm:` e `group-data-[...]` decidiria quem vence; em CSS sem camada a regra é clara: o palco sempre vence o utilitário base.
- Por isso o arquivo é sem camada de propósito: não mova as regras de palco para `@layer`.
- Mais de seis valores encadeados em várias regras do palco `story` (`clamp` com `min()` e `svh`, `grid-template-areas`).

## 8. Verificação obrigatória

- `npm run typecheck`
- `npm run build`
- `for t in scripts/*.test.mjs; do node --experimental-strip-types --test "$t"; done` (50 testes)
- No Chrome headless, em 390, 1024 e 1440 px:
  - clique em cada cartão (foto, nome, "Ver perfil" e moldura devem abrir);
  - Esc, setas, Tab, Enter e "Fechar";
  - movimento reduzido (sem giro, sem leque);
  - JavaScript desligado (frente e verso visíveis, sem botões);
  - texto ampliado (simular com `.person-kicker { font-size: 30px }`);
  - sem rolagem horizontal em 390 e 1024.
- Comparar capturas antes e depois da migração. Não pode haver diferença de layout que não tenha sido pedida.

## 9. Formato de entrega

- MUDOU: arquivos alterados e o que saiu de CSS para Tailwind.
- VALIDAÇÃO: comandos executados e resultado.
- TESTE MANUAL: passos feitos no navegador.
- PENDENTE: o que ficou em CSS e por quê, e o que não foi possível verificar.
