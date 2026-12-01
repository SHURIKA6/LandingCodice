# Imagem de compartilhamento

`card.html` é a fonte de `public/media/codice-share-v1.png` (PNG opaco, 1200 × 630 px), usada pelo Open Graph e pelo Twitter em todas as páginas: marca e frase “Sites e sistemas sob medida.” à esquerda, escultura azul à direita. É a versão escolhida pelo dono.

O endereço antigo `/media/codice-share-v2.png` redireciona para a v1 (`next.config.ts`). O texto alternativo fica em `src/data/metadata.ts`.

## Exportar

1. Na raiz do repositório: `python -m http.server 4322 --bind 127.0.0.1`.
2. Abrir `http://127.0.0.1:4322/docs/sharing-preview/card.html` com viewport de 1200 × 630.
3. Esperar `document.fonts.ready` e o `decode()` da imagem.
4. Capturar só `.card`, em escala 1, e salvar com um nome novo (`codice-share-v3.png`, por exemplo): o cache não deixa trocar um arquivo no mesmo endereço na hora.
5. Atualizar o endereço em `src/data/metadata.ts`, `src/app/page.tsx` (dados estruturados), `src/app/sitemap.ts` e no destino do redirecionamento em `next.config.ts`.
6. Encerrar o servidor com `Ctrl+C`.
