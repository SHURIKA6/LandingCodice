'use client';

import { useEffect } from 'react';
import { useMotionValue, useScroll, useSpring } from 'framer-motion';
import { HeroSculpture } from './HeroSculpture';
import { useMotionMode } from './useMotionMode';

/**
 * The blue sculpture keeps the motion it had in the previous opening: a finite arc driven by the
 * page scroll and a sprung pointer parallax (mouse on desktop; finger on phones and tablets since
 * 28/11/2026, when the owner also asked for the continuous float in hero-sculpture.css). Pointer state
 * resets whenever the opening is not the thing being watched. `priority` marks it as the opening's visual
 * (the only image allowed a high fetch priority) while the team photo has not arrived.
 */
export function OpeningSculpture({ priority = false }: { priority?: boolean }) {
  const mode = useMotionMode();
  const { scrollY } = useScroll();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 90, damping: 24, restDelta: .05 });
  const y = useSpring(pointerY, { stiffness: 90, damping: 24, restDelta: .05 });

  useEffect(() => {
    const host = document.getElementById('inicio');
    const reset = () => { pointerX.set(0); pointerY.set(0); x.jump(0); y.jump(0); };
    if (!host || mode === 'static') { reset(); return; }
    // Mouse on desktop, finger on phones and tablets: the same sprung lean, passive listeners only, so
    // a touch that turns into a scroll is never held back (the browser then cancels the pointer).
    const pointer = mode === 'desktop' ? 'mouse' : 'touch';
    const move = (event: PointerEvent) => {
      if (event.pointerType !== pointer) return;
      const bounds = host.getBoundingClientRect();
      pointerX.set(((event.clientX - bounds.left) / bounds.width - .5) * 22);
      pointerY.set(((event.clientY - bounds.top) / bounds.height - .5) * 14);
    };
    const leave = () => { pointerX.set(0); pointerY.set(0); };
    const visibility = () => { if (document.hidden) reset(); };
    const events = pointer === 'touch' ? ['pointerleave', 'pointerup', 'pointercancel'] : ['pointerleave'];
    host.addEventListener('pointermove', move, { passive: true });
    if (pointer === 'touch') host.addEventListener('pointerdown', move, { passive: true });
    events.forEach(name => host.addEventListener(name, leave));
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('blur', reset);
    return () => {
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerdown', move);
      events.forEach(name => host.removeEventListener(name, leave));
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('blur', reset);
      reset();
    };
  }, [mode, pointerX, pointerY, x, y]);

  return <HeroSculpture mode={mode} scrollY={scrollY} pointerX={x} pointerY={y} priority={priority} />;
}
