import type { CSSProperties, ReactNode } from 'react';

/** How a line reads: the command typed, a step that passed, the failure, secondary output, or plain output. */
export type TerminalTone = 'command' | 'ok' | 'error' | 'quiet' | 'plain';
/** What a line sounds like on /devs, when the sound is on: keys typed, a tick, or the closing chord. */
export type TerminalSound = 'type' | 'tick' | 'chord';
export type TerminalLine = {
  readonly text: ReactNode;
  /** When the line prints, in ms after the first one. */
  readonly at: number;
  readonly tone?: TerminalTone;
  readonly sound?: TerminalSound;
};

const tones: Record<TerminalTone, string> = {
  command: 'text-paper',
  ok: 'text-blue-soft',
  error: 'text-[#ff9d9d]',
  quiet: 'text-[#9aa6bd]',
  plain: 'text-[#d7deea]',
};

/**
 * Real tool output of this site (the 404's `curl -I`, /devs' `npm run build`), printed straight on the ink
 * field: no window, no title bar. Monospace because it is code output, in English because the tools print
 * English, so `lang="en"` and no translation. Every line is in the server HTML; the lines then print at their
 * own `at` in CSS alone (globals.css, "Terminal"), so the text is complete without script, with reduced motion
 * and with enlarged text. `data-done` shows the end state at once. The last line is the prompt with the cursor.
 */
export function Terminal({ lines, done = false }: { lines: readonly TerminalLine[]; done?: boolean }) {
  return <pre
    lang="en"
    translate="no"
    className="terminal m-0 font-mono text-[0.75rem] leading-[1.7] whitespace-pre-wrap [overflow-wrap:anywhere] min-[400px]:text-[0.8125rem] md:text-[0.875rem]"
    data-done={done || undefined}
  >
    {lines.map(({ tone = 'plain', text, at }, index) => <span
      key={index}
      className={`terminal-line block min-h-[1lh] ${tones[tone]}`}
      style={{ '--at': `${at}ms` } as CSSProperties}
      data-last={index === lines.length - 1 || undefined}
    >{text}</span>)}
  </pre>;
}

/** The moment the last line prints, in ms after the first one. */
export const lastAt = (lines: readonly TerminalLine[]) => Math.max(...lines.map(line => line.at));
