import type { NextConfig } from 'next';

// O Next bloqueia recursos internos do modo de desenvolvimento (HMR, fontes do overlay)
// quando a origem da requisição não está na lista. O servidor iniciado com --lan sobe
// em 0.0.0.0 e deixa de liberar o host inicial, o que impede a hidratação da página no
// celular e no 127.0.0.1 do próprio computador. Os endereços da rede local chegam pelo
// ambiente, montados por scripts/dev.mjs.
const allowedDevOrigins = [
  '127.0.0.1',
  '[::1]',
  ...(process.env.DEV_ALLOWED_ORIGINS ?? '').split(',').map(origin => origin.trim()).filter(Boolean),
];

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  allowedDevOrigins,
  async redirects() {
    return [{
      source: '/media/codice-share-v2.png',
      destination: '/media/codice-share-v1.png',
      permanent: false,
    }];
  },
  async rewrites() {
    return [
      ...['', '/forma', '/fluxo', '/ritmo'].map(path => ({
        source: `/estudo${path}`,
        destination: `/estudo${path}/index.html`,
      })),
      { source: '/api/v1', destination: '/api' },
      { source: '/api/v1/:path*', destination: '/api/:path*' },
    ];
  },
  async headers() {
    return [
      { source: '/estudo/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      // Imagens públicas: sem nome versionado em todos os casos, por isso um dia de validade e
      // revalidação em segundo plano, nunca `immutable`. Para trocar uma imagem na hora, mude o nome.
      {
        source: '/:folder(brand|team|media|services)/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
    ];
  },
};
export default config;
