'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';

/** A block of words that enters once, from one side (globals.css, "Entrances"). The server HTML shows it, so
 *  nothing waits on the script. After hydration a block on or above the screen stays as it is; one still below
 *  it is armed (`data-reveal-armed`, hidden on its side) and gets `data-revealed` when its top crosses 78% of
 *  the screen, when a reload or a jump leaves it above the screen, or when focus reaches it, so a focused
 *  control is never invisible. Hiding only what is off screen means the arming itself is never seen. */
export function Reveal({ as = 'div', from, className, children }: {
  as?: 'div' | 'ol';
  from: 'left' | 'right';
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window) || node.hasAttribute('data-revealed')) return;
    if (!node.hasAttribute('data-reveal-armed') && node.getBoundingClientRect().top < innerHeight) {
      node.setAttribute('data-revealed', '');
      return;
    }
    node.setAttribute('data-reveal-armed', '');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) reveal();
    }, { rootMargin: '0px 0px -22% 0px' });
    const reveal = () => {
      node.setAttribute('data-revealed', '');
      observer.disconnect();
      node.removeEventListener('focusin', reveal);
    };
    observer.observe(node);
    node.addEventListener('focusin', reveal);
    return () => { observer.disconnect(); node.removeEventListener('focusin', reveal); };
  }, []);
  const Tag = as as 'div';
  return <Tag ref={ref as RefObject<HTMLDivElement>} className={className} role={as === 'ol' ? 'list' : undefined /* Safari drops list semantics with list-style:none */} data-reveal="" data-reveal-from={from}>{children}</Tag>;
}
