import type { CSSProperties } from 'react';

/** Marks a label, paragraph, list item or action as the `index`-th step of its block's cascade
 *  (Reveal.tsx). Kept outside the client component so the server page can call it. */
export function revealItem(index: number) {
  return { 'data-reveal-item': '', style: step(index) };
}

/** The `--i` custom property alone, for cascades that are not Reveal items. */
export const step = (index: number) => ({ '--i': index }) as CSSProperties;
