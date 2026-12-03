---
name: Codice — Pessoas em cena
description: Composição clara, campos de cor, tipografia expressiva e retratos reais.
colors:
  paper: "oklch(98.14% .0045 258.32)"
  ink: "oklch(24.26% .0404 259.3)"
  blue: "oklch(52.65% .2634 267.74)"
  mist: "oklch(91.93% .0214 259.19)"
  quiet: "oklch(48.71% .0439 261.92)"
  line: "oklch(46% .095 259.3 / .26)"
  blue-hover: "oklch(45.77% .2368 266.88)"
  blue-soft: "oklch(78.2% .111 275.63)"
  blue-pale: "oklch(92.99% .0334 272.79)"
  ink-quiet: "oklch(77.4% .0342 262.66)"
  ink-raised: "oklch(28.49% .0484 260.74)"
  ink-line: "oklch(98.14% .0045 258.32 / .14)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontWeight: "200–800"
  body:
    fontFamily: "Source Sans 3, sans-serif"
    fontWeight: "200–900"
---

# Sistema visual da Codice

## Cor

| Token | Uso |
| --- | --- |
| `paper` | Base clara |
| `ink` | Texto e campo escuro (serviços, topo das subpáginas) |
| `blue` | Ação, palavra em destaque, fechamento |
| `mist` | Campo suave e moldura deslocada dos retratos |
| `quiet` | Texto secundário |
| `line` | Fios e divisores: tinta a 26% de opacidade, igual ao antigo `#c5cfdf` sobre `paper` e se adapta a `mist` e branco. No campo escuro de serviços vira um tom claro sólido |
| `blue-soft` | Destaque sobre o campo escuro (o `blue` não tem contraste ali) |
| `blue-pale` | Texto secundário sobre azul |
| `ink-quiet` | Texto secundário sobre o campo escuro (8:1) |
| `ink-raised` | Superfície elevada sobre o campo escuro (moldura das capturas) |
| `ink-line` | Fios sobre o campo escuro |

Tokens em `@theme` e `:root` (`src/app/globals.css`), em OKLCH. Degradês de cor interpolam em `oklch`; só máscaras de preto para transparente ficam em sRGB.

## Tipografia

Bricolage Grotesque em marca, títulos e nomes; Source Sans 3 em leitura e controles. Locais, com `font-display: swap` e licenças preservadas. Títulos em peso 500, com uma palavra em azul quando ajuda a ler. No desktop os títulos de capítulo vão até 52 px (o de `#proposta`, até 84 px), os nomes até 84 px, a abertura até 86 px e o fechamento até 72 px. Tamanhos de texto em `rem` (os valores aqui são a 16 px de raiz), para seguir o tamanho de fonte escolhido no navegador; só a palavra do rodapé, medida pela largura, fica fora disso.

## Layout

- Medida de 1200 px (`.section-shell`); cabeçalho fixo de 80 px (72 px até 767 px).
- No desktop, cada capítulo ocupa ao menos uma tela. No celular, a altura segue o conteúdo, com 48 px de respiro; o fechamento ocupa a tela.
- Sem rótulos acima de títulos. Exceções: o da abertura e o “Prazer,” antes de cada nome. Numeração só no processo, que é uma sequência.
- Listas em linhas com fios, sem cartões repetidos.

## Home

| Ordem | Seção | Composição |
| --- | --- | --- |
| 1 | `#inicio` | Texto à esquerda, escultura à direita; no celular a escultura vem antes, centralizada |
| 2 | `#proposta` | Título largo, texto, três frentes à esquerda e dados de atendimento à direita |
| 3 | `#servico` | Campo escuro. Captura e texto de cada serviço, com a assinatura de quem cuida. No palco do desktop, o título do capítulo fica só para leitores de tela |
| 4 | `#trabalho` | Folha clara de cantos arredondados sobre o campo escuro; quatro frases corridas |
| 5 | `#pacote` | O processo em quatro passos |
| 6 | `#faq` | Título à esquerda e perguntas à direita; uma aberta por vez |
| 7 | `#a-gente` | Leque de quatro cartões, todos visíveis; grade 2x2 no celular |
| 8 | `#contato` | Campo azul, chamada, botão e a palavra “codice” de borda a borda |

**Passagens:** para `#proposta`, corte direto; para `#servico`, cantos que se abrem, faixa clara inclinada e linha azul ligados à rolagem; para `#trabalho`, a folha arredondada; para `#pacote`, degradê suave; para `#faq`, corte limpo no mesmo fundo; para `#contato`, degradê que desliza com a rolagem.

## Movimento

- **Entradas:** só `opacity` e `transform`, uma keyframe (`enter`), com `--enter-rise`, `--enter-slide`, `--enter-duration` (1200 ms) e `--enter-stagger` (120 ms). Sobem no celular e entram pelos lados a partir de 1024 px. Cada bloco entra uma vez (`Reveal.tsx`). Com movimento reduzido, só opacidade, em 500 ms.
- **Logo:** os dois Cs chegam líquidos pelas bordas e se juntam em 1 s; depois flutuam em ciclo de 7 s. É o único movimento contínuo. Para com movimento reduzido, texto ampliado ou aba oculta. Não há botão de pausa, por decisão do dono.
- **Serviços:** no desktop, palco de 400vh com transição entre paradas; no celular em retrato, palco de 300svh com barra de progresso acima do botão flutuante. Nos demais casos, lista.
- **Equipe:** leque com os quatro cartões ao mesmo tempo; cada cartão vira no próprio eixo para mostrar o verso, e o aberto centraliza e sobe enquanto os outros recuam. Grade 2x2 no celular, fluxo em texto ampliado e sem giro com movimento reduzido. No hover com mouse, um brilho azul suave acompanha o ponteiro na frente do cartão (desligado com movimento reduzido e texto ampliado). Sem trilho de rolagem.
- **Rodapé:** as letras de “codice” se encaixam com a rolagem e respondem ao ponteiro.
- Sem novos palcos fixos ou ciclos sem pedido do dono.

## Páginas de leitura

`/about`, `/contact`, `/developers`, `/devs`, `/docs`, `/privacy` e a 404 usam `Subpage.tsx`: cabeçalho da home, título e primeiro parágrafo no campo escuro, conteúdo na folha arredondada, rodapé azul e botão flutuante. Só a abertura e o rodapé se movem.

**Easter eggs** (pedido do dono, como nos outros sites da equipe): a 404 mostra o `curl -I` real do endereço visitado e volta ao início em 8 s depois de imprimir, até qualquer toque, tecla ou “Ficar aqui”; `/devs` (créditos de quem tem commit, link “Créditos” no rodapé, `noindex`) abre com um terminal em tela cheia que roda o `npm run build` real do site e o deploy na Vercel (`src/data/build.ts`, rotas conferidas por `scripts/build-output.test.mjs`); logo depois do “🚀 Launched” o terminal sobe e some, e os créditos entram como página recém-publicada. Tem “Com som” e “Pular”; Esc, roda, toque ou foco fora também fecham; “Rodar de novo”, no topo da página, reabre. Os dois usam `Terminal.tsx`: saída real das ferramentas, em inglês e monoespaçada, direto no campo escuro, sem janela nem piadas inventadas; as linhas entram por opacidade só em CSS. Sem JavaScript, com movimento reduzido ou texto ampliado, aparecem prontas e sem controles. Se o build mudar muito, atualize os números com uma execução real.

## Componentes

- `.button` e `.button-primary`: ação principal, cantos de 3 px.
- `.text-link`: link com sublinhado.
- Menu do desktop: caixa normal, 15 px, peso 600; sem maiúsculas espaçadas.
- Menu do celular: pílula de 44 px com a palavra “Menu” visível ao lado das duas barras.
- `Arrow.tsx`: um desenho, quatro direções. `external` abre outra aba, `next` segue no site, `down` desce, `up` volta ao início. Setas em links e nas perguntas do FAQ. O traço é `non-scaling-stroke` e a espessura vem do CSS (`--icon-stroke`): 1,75 px em botões e no menu, 1,5 px em links e no FAQ, 1,25 px no rodapé, acompanhando o peso do texto ao lado; nos links o tamanho segue o texto (`em`).
- Botão flutuante de WhatsApp: sempre visível, oculto com o menu aberto.

## Acessibilidade

Foco visível em todo controle; contraste mínimo de 4,5:1 no texto; alvos de 44 px (links dentro do texto ganham a área por um pseudoelemento, sem crescer a linha); texto de no mínimo 12 px; sem rolagem horizontal; com texto ampliado (zoom de texto ou fonte maior no navegador, detectados por `LargeTextManager`), os palcos viram leitura em fluxo; zoom nunca é bloqueado.

## Compartilhamento

Card de 1200 × 630 px: marca e frase à esquerda, escultura à direita, sobre `paper`. [Fonte editável](docs/sharing-preview/README.md).
