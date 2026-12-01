import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { buildRoutes } from '../src/data/build.ts';

const app = fileURLToPath(new URL('../src/app/', import.meta.url));

/** The routes `next build` lists for src/app: pages, route handlers, the metadata files and the 404. */
function appRoutes(dir = app) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return appRoutes(path);
    const route = '/' + relative(app, dir).split(sep).filter(Boolean).join('/');
    const clean = route === '/' ? '/' : route;
    if (entry.name === 'page.tsx' || entry.name === 'route.ts') return [clean];
    if (dir === app && entry.name === 'robots.ts') return ['/robots.txt'];
    if (dir === app && entry.name === 'sitemap.ts') return ['/sitemap.xml'];
    if (dir === app && entry.name === 'not-found.tsx') return ['/_not-found'];
    return [];
  });
}

test('the build shown on /devs lists exactly the routes in src/app', () => {
  assert.deepEqual(buildRoutes.map(([, path]) => path).sort(), appRoutes().sort());
});
