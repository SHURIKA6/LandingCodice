# Codice

Landing da Codice, estúdio de programação e web design em Sinop (MT). Produção: <https://landing-codice.vercel.app>

## Rodar

Requer Node.js 26.

```sh
npm install
npm run dev -- --background
```

A prévia fica em <http://localhost:4321>. Use `npm run dev -- status`, `logs` ou `stop` para gerenciar o servidor, e `--lan` para abrir no celular pela mesma rede.

## Verificar

```sh
npm run typecheck
npm run build
for t in scripts/*.test.mjs; do node --experimental-strip-types --test "$t"; done
```

## Publicar

Push em `main` publica na Vercel.

## Variáveis de ambiente (opcionais)

| Variável | Para quê |
| --- | --- |
| `SITE_URL` | URL pública usada em canonical, sitemap e dados estruturados |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | Verificação nos buscadores |
| `CODICE_RATE_LIMIT` | Requisições por minuto na API (padrão: 300; `CODEX_RATE_LIMIT`, o nome antigo, ainda vale) |

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | Landing |
| `/about`, `/contact`, `/privacy` | Empresa, contatos e privacidade |
| `/docs`, `/developers` | Recursos técnicos |
| `/api`, `/api/v1`, `/api/health`, `/api/contacts` | API pública, somente leitura; erros em JSON |
| `/.well-known/mcp`, `/.well-known/mcp.json` | Servidor e manifesto MCP |
| `/openapi.json`, `/llms.txt`, `/llms-full.txt` | Descrições para agentes |
| `/estudo` | Estudos visuais antigos, congelados e fora da busca |

As páginas também respondem em Markdown a pedidos com `Accept: text/markdown`. A CLI da API está em `cli/`.

## Documentação

- [AGENTS.md](AGENTS.md): como trabalhar no repositório e regras que não podem quebrar.
- [PRODUCT.md](PRODUCT.md): serviços, oferta, pessoas e o que pode ser afirmado.
- [DESIGN.md](DESIGN.md): sistema visual e movimento.
- [docs/sharing-preview/](docs/sharing-preview/README.md): fonte da imagem de compartilhamento.
