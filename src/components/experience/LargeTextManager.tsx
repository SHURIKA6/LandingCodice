'use client';

import { useEffect } from 'react';

function measureLargeText(): boolean {
  const kicker = document.querySelector<HTMLElement>('.person-kicker');
  if (!kicker) {
    // No team stage on this page: fall back to a generic check (root font growth).
    const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    return rootSize > 16 * 1.25;
  }
  const style = getComputedStyle(kicker);
  const authored = parseFloat(style.getPropertyValue('--person-kicker-size')) || 14;
  return parseFloat(style.fontSize) > authored * 1.25;
}

/**
 * Global enlarged-text signal (30/11/2026).
 * Owns `document.documentElement[data-large-text]` for the whole page, so no
 * chapter (Hero, services, footer) measures it itself. Other stages only read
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
