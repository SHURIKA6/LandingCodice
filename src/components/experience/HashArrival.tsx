'use client';

import { useLayoutEffect } from 'react';
import { scrollPageTo } from './scrollEngine';

/** How long the home's stages may still grow after hydration. */
const SETTLE_MS = 2500;

/**
 * Arriving on a section from another address (/#trabalho from a reading page): the browser jumps while the page is
 * still the server's flow, then the stages grow above the target and leave it far below. While the height keeps
 * changing, the target is aligned again. Reloads and back/forward keep the browser's own restoration, and the
 * first touch, wheel, key or press hands the page back to the visitor. A layout effect, so it reads the position
 * while the layout is still the server's: a page already somewhere else was scrolled before the script arrived.
 */
export function HashArrival() {
  useLayoutEffect(() => {
    let id = '';
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { /* A malformed address names no section. */ }
    const target = id ? document.getElementById(id) : null;
    const page = document.getElementById('conteudo');
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (!target || !page || navigation?.type !== 'navigate' || !('ResizeObserver' in window)) return;
    const position = () => target.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
    // Where the browser's own jump lands. At zero it may not have jumped yet.
    const landing = Math.max(0, Math.min(position(), document.documentElement.scrollHeight - innerHeight));
    if (scrollY > 0 && Math.abs(scrollY - landing) > innerHeight / 4) return;
    let frame = 0;
    const align = () => {
      frame = 0;
      const top = position();
      if (Math.abs(scrollY - top) > 1) scrollPageTo(top, { immediate: true });
    };
    const observer = new ResizeObserver(() => { if (!frame) frame = requestAnimationFrame(align); });
    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    const release = () => {
      observer.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer);
      inputs.forEach(name => removeEventListener(name, release));
    };
    const timer = window.setTimeout(release, SETTLE_MS);
    inputs.forEach(name => addEventListener(name, release, { passive: true }));
    observer.observe(page);
    return release;
  }, []);
  return null;
}
