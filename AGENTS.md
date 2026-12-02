# Codice: instruções para agentes

Leia também [PRODUCT.md](PRODUCT.md) (o que a empresa oferece) antes de mexer em texto, e [DESIGN.md](DESIGN.md) (como o site se parece e se move) antes de mexer em interface.

## Como trabalhar

- Commit e push só quando o dono pedir. Push em `main` publica em produção na Vercel.
- Mais de uma pessoa envia para `main`: rode `git fetch` antes de começar e antes de enviar.
- Não versionar resultados de teste, relatórios, logs, capturas nem outros artefatos de verificação. Resultados vão no chat; arquivos temporários, na pasta temporária do sistema.
- Antes de mudar a interface, leia as skills globais do dono em `~/.agents/skills/` (antislop, antislop-ui, antislop-layoutmobile, frontend-design, impeccable, ui-ux-pro-max).
- Documentação curta e atual: ao mudar uma decisão, edite a regra correspondente. O histórico fica no git, sem blocos datados empilhados.
- Texto do site sem travessão: use vírgula, ponto, dois-pontos ou, em títulos de página, `|`.

## Comandos

```sh
npm run dev -- --background          # prévia em http://localhost:4321 (--lan expõe na rede local)
npm run dev -- status | logs | stop
npm run typecheck
npm run build
for t in scripts/*.test.mjs; do node --experimental-strip-types --test "$t"; done
```

Mudanças de interface também precisam de conferência no navegador: celular e desktop, teclado, toque, movimento reduzido e sem JavaScript. Antes de mexer em rotas, metadados ou componentes de servidor e cliente, consulte a [documentação do Next.js](https://nextjs.org/docs/app).

## Mapa

| Caminho | Conteúdo |
| --- | --- |
| `src/app/` | Rotas (App Router), `globals.css`, metadados, API |
| `src/components/experience/` | Capítulos da home, cabeçalho, rodapé e movimento |
| `src/components/` | Moldura das páginas de leitura (`Subpage`), listas e equipe |
| `src/data/` | Textos, pessoas, contatos, serviços, oferta, FAQ |
| `src/lib/` | Markdown para agentes, MCP, erros e limite de taxa da API |
| `public/` | Assets, `llms*.txt`, `openapi.json`, estudos congelados em `estudo/` |
| `scripts/` | Servidor local, testes e geração das camadas da escultura |
| `cli/` | CLI da API pública |

## Regras técnicas

- Stack: Next.js App Router, React, TypeScript, Tailwind CSS, Lenis e Framer Motion. Node `26.x` fixo (a configuração do projeto na Vercel não prevalece sobre isso).
- Estilo novo entra como utilitário Tailwind. CSS fora de camada vence qualquer utilitário: use só para estados de movimento, `data-*`, keyframes e seletores que utilitários não expressam bem. Nomes de classe existentes são usados por scripts, testes e CSS.
- O que migrar para Tailwind e o que fica em CSS (incluindo `team-fan.css`, que fica em CSS por decisão): ver [docs/css-para-tailwind.md](docs/css-para-tailwind.md).
- Framer Motion roda em `LazyMotion strict`: use `m.*`, nunca `motion.*`.
- `LargeTextManager` é o único dono de `data-large-text`; os demais leem com `useLargeText()`.
- Todo conteúdo existe no HTML do servidor. Sem JavaScript, com movimento reduzido ou texto ampliado, a página continua completa e legível. Nada focado fica escondido esperando animação.
- Saltos de rolagem por script usam `scrollPageTo` (`scrollEngine.ts`).
- Dados: contatos em `site.ts`, pessoas em `team.ts`, serviços em `services.ts`, FAQ em `faq.ts`, textos da home em `landing.ts` e `opening.ts`. Fora disso, os títulos de capítulo ficam em `page.tsx`, que também repete telefone e perfis do GitHub nos dados estruturados.
- Ao mudar oferta, orçamento ou posicionamento, atualize juntos os textos escritos à mão: `/about`, `/docs`, os metadados de `layout.tsx`, `agent-markdown.ts`, `mcp-handler.ts`, `public/.well-known/mcp.json`, `public/openapi.json` e `public/llms*.txt`.
- O canonical da home fica em `page.tsx`; o layout não declara `canonical` nem `robots`, para o 404 sair só com `noindex`. Subpáginas usam `subpageMetadata`.
- Na home, o WhatsApp fica só no botão de `#contato` e no botão flutuante.
- `@vercel/speed-insights` está descrito em `/privacy` e no Markdown dessa página: se sair ou mudar, ajuste os três. Fora da Vercel o script dele responde 404. Plano Hobby; não trocar sem o dono.

## Assets

- Originais não são editados, recortados nem reconstruídos. O site usa derivados WebP, só redimensionados ou recodificados, cada um com um `<arquivo>.webp.json` ao lado (origem, bytes, hash, transformações).
- Imagem nova ou trocada ganha nome novo: o cache é de um dia, com revalidação de sete.
- Preservar manifestos, proveniência e licenças das fontes.
- Retratos: `team.ts` aponta para os `*-web.webp`; o recorte do retrato de Jose Vitor depende do nome do arquivo.
- Escultura: larguras 360, 520 e 680 px em `srcSet`; se o espaço dela mudar, ajuste `sizes` em `HeroSculpture.tsx`. As camadas saem de `node scripts/split-sculpture.mjs` (e `--liquid`). Não usar filtro SVG ao vivo: derruba a taxa de quadros.
- Imagem de compartilhamento: `/media/codice-share-v1.png`, escolhida pelo dono. Fonte em [docs/sharing-preview/](docs/sharing-preview/README.md).

## Foto da equipe (ainda não enviada)

Enquanto `openingPhoto` em `src/data/opening.ts` for `null`, a escultura azul é o visual da abertura. Quando a foto chegar:

1. Salvar o arquivo como recebido em `public/team/equipe.<extensão original>`.
2. Criar `public/team/equipe.json` com os campos de uma entrada de `public/team/manifest.json` (`id: "equipe"`, `name: "Equipe da Codice"`, `sourceType: "user-attachment"`, nome original, data, MIME, dimensões, bytes, SHA-256), sem editar o manifesto.
3. Se passar de ~250 KB, gerar `equipe-web.webp` só redimensionando ou recodificando e registrar o derivado no mesmo JSON.
4. Preencher `openingPhoto` com alt “Equipe da Codice”; só citar nomes se o dono confirmar quem aparece.
5. Refazer a verificação completa.

## Não recolocar sem pedido do dono

Botão de pausa da logo, link “Ver soluções” e botão de WhatsApp na abertura, “Vamos conversar” no cabeçalho, “Conversar sobre um sistema”, o título visível e a fileira de nomes no palco de serviços do desktop, barra de progresso e “Conheça o que fazemos” na equipe, links “Ver no GitHub” nos serviços, blocos de projetos e do pacote, preço na página e rótulos acima de títulos. O “Prazer,” da equipe fica: é o elemento que detecta texto ampliado.

## Em aberto com o dono

- Foto da equipe.
- Biografias da equipe: o verso dos cartões (`TeamFan.tsx`) mostra só o serviço até o dono mandar os textos.
- Quantos contatos publicar: o Markdown para agentes mostra dois; `/contact`, API e MCP mostram quatro.
- Grafia “Jose” ou “José”.
- Linha de escopo da Consultoria.
- Manter o nome da âncora `#pacote`, que hoje é o processo.
- CNPJ, razão social e encarregado de dados: `/privacy` cita só “Codice, Sinop, Mato Grosso”.
- `/terms` é rascunho: revisar cancelamento, reembolso, correção de defeitos e o compromisso de apagar conversas a pedido em `/privacy`.
