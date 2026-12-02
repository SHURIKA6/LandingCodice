'use client';

import { useEffect } from 'react';

/** Text is enlarged when the browser's font size grows the root (type is in rem), or when the team's kicker,
 *  authored in rem at a 16 px root, renders over 125% (a minimum font size or text-only zoom). */
function measureLargeText(): boolean {
  if (parseFloat(getComputedStyle(document.documentElement).fontSize) > 16 * 1.25) return true;
  const kicker = document.querySelector<HTMLElement>('.person-kicker');
  if (!kicker) return false;
  const style = getComputedStyle(kicker);
  const authored = (parseFloat(style.getPropertyValue('--person-kicker-size')) || .875) * 16;
  return parseFloat(style.fontSize) > authored * 1.25;
}

/**
 * Global enlarged-text signal (30/11/2026).
 * Owns `document.documentElement[data-large-text]` for the whole page, so no
 * chapter (team, services, footer) measures it itself. Other stages only read
 * it through `useLargeText()`.
 */
export function LargeTextManager() {
  useEffect(() => {
    let frame = 0;
    const apply = () => {
      frame = 0;
      const large = measureLargeText();
      document.documentElement.toggleAttribute('data-large-text', large);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    apply();
    const resize = () => schedule();
    window.addEventListener('resize', resize, { passive: true });
    // The team stage mounts after hydration: re-check when its nodes appear.
    const bodyObserver = new MutationObserver(schedule);
    bodyObserver.observe(document.body, { childList: true, subtree: true });
    const textObserver = new ResizeObserver(schedule);
    document.querySelectorAll('.person-kicker, .person-name').forEach((node) => textObserver.observe(node));
    return () => {
      window.removeEventListener('resize', resize);
      bodyObserver.disconnect();
      textObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
