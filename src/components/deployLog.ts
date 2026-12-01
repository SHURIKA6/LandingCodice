import type { TerminalLine } from './Terminal';
import { buildRoutes, buildRun, deployRun } from '../data/build';

const lines: TerminalLine[] = [];
let clock = 0;
/** Adds a line `wait` ms after the previous one. */
const add = (wait: number, line: Omit<TerminalLine, 'at'>) => {
  clock += wait;
  lines.push({ ...line, at: clock });
};

// npm run build, as it printed for this site (src/data/build.ts).
add(0, { tone: 'command', text: '$ npm run build', sound: 'type' });
add(300, { tone: 'quiet', text: '> landingcodice@0.1.0 build' });
add(0, { tone: 'quiet', text: '> next build' });
add(0, { text: '' });
add(300, { tone: 'command', text: `▲ Next.js ${buildRun.next} (Turbopack)` });
add(250, { tone: 'ok', text: `✓ Running next.config.ts took ${buildRun.configMs}ms`, sound: 'tick' });
add(200, { text: '  Creating an optimized production build ...' });
add(500, { tone: 'ok', text: `✓ Compiled successfully in ${buildRun.compiled}`, sound: 'tick' });
add(200, { text: '  Running TypeScript ...' });
add(350, { text: `  Finished TypeScript in ${buildRun.typescript} ...` });
add(100, { text: `  Collecting page data using ${buildRun.workers} workers ...` });
add(300, { tone: 'ok', text: `✓ Generating static pages using ${buildRun.workers} workers (${buildRun.staticPages}/${buildRun.staticPages}) in ${buildRun.staticMs}ms`, sound: 'tick' });
add(150, { text: '  Finalizing page optimization ...' });
add(150, { text: '' });
add(0, { tone: 'command', text: 'Route (app)' });
buildRoutes.forEach(([kind, path], index) => add(25, {
  text: `${index === 0 ? '┌' : index === buildRoutes.length - 1 ? '└' : '├'} ${kind} ${path}`,
}));
add(80, { text: '' });
add(0, { tone: 'quiet', text: 'ƒ Proxy (Middleware)' });
add(80, { text: '' });
add(0, { tone: 'quiet', text: '○  (Static)   prerendered as static content' });
add(0, { tone: 'quiet', text: 'ƒ  (Dynamic)  server-rendered on demand' });
add(200, { text: '' });

// The production deploy.
add(700, { tone: 'command', text: '$ vercel --prod', sound: 'type' });
add(400, { tone: 'quiet', text: `Vercel CLI ${deployRun.cli}` });
add(900, { tone: 'ok', text: `✅  Production: ${deployRun.url} [${deployRun.duration}]`, sound: 'tick' });
// The last line: right after it the layer rises and the credits take its place.
add(400, { tone: 'command', text: '🚀 Launched', sound: 'chord' });

/** The whole log of /devs: the site's build and its production deploy. */
export const deployLog: readonly TerminalLine[] = lines;
/** When the last line prints, in ms after the first. */
export const deployLogEnd = clock;
