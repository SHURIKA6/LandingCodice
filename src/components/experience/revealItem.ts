import type { CSSProperties } from 'react';

/** Marks a label, paragraph, list item or action as the `index`-th step of its block's cascade
 *  (Reveal.tsx). Kept outside the client component so the server page can call it. */
export function revealItem(index: number) {
  return { 'data-reveal-item': '', style: { '--i': index } as CSSProperties };
}
