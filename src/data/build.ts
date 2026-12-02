/**
 * What `npm run build` printed for this site (Next.js 16.4.6, 30/11/2026), shown on /devs. Times and worker
 * counts come from that one run; the route table is the real one, and scripts/build-output.test.mjs fails
 * when a route is added or removed in src/app without updating it here.
 */
export const buildRun = {
  next: '16.4.6',
  configMs: 45,
  compiled: '2.4s',
  typescript: '3.4s',
  workers: 11,
  staticPages: 14,
  staticMs: 1160,
} as const;

/** ○ prerendered as static content, ƒ server-rendered on demand: in the order `next build` lists them. */
export const buildRoutes = [
  ['○', '/'],
  ['○', '/_not-found'],
  ['ƒ', '/.well-known/mcp'],
  ['○', '/about'],
  ['ƒ', '/api'],
  ['ƒ', '/api/[...slug]'],
  ['ƒ', '/api/contacts'],
  ['ƒ', '/api/health'],
  ['○', '/contact'],
  ['○', '/developers'],
  ['○', '/devs'],
  ['○', '/docs'],
  ['○', '/privacy'],
  ['○', '/terms'],
  ['○', '/robots.txt'],
  ['○', '/sitemap.xml'],
] as const;

/** The response headers of a missing page in production (`curl -I`), without date, id and cache values. */
export const notFoundHeaders = [
  'cache-control: public, max-age=0, must-revalidate',
  'content-type: text/html; charset=utf-8',
  'server: Vercel',
  'vary: Accept',
  'x-matched-path: /404',
] as const;

/**
 * The production deploy that follows the build on /devs: the CLI's version and the real duration of the last
 * production deployment (`vercel inspect`, 30/11/2026: 18s build + 20s post-build).
 */
export const deployRun = {
  cli: '68.0.0',
  url: 'https://landing-codice.vercel.app',
  duration: '38s',
} as const;
