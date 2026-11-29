'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { landing } from '../../data/landing';
import { Arrow } from './Arrow';
import { useMotionMode } from './useMotionMode';
import { useLargeText } from './useLargeText';
import './interaction-motion.css';
import './mobile-chapters.css';

/** One list, in page order, for the header links and the menu; the menu also reaches #contato. */
const navigation = landing.navigation;
const menuLinks = [...landing.navigation, landing.menuContact];
const navigationLabel = 'Navegação principal';

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null);
  const mode = useMotionMode();
  const largeText = useLargeText();
  // Orientation only: one 2px accent that fills as the page is read. Transform-only,
  // hidden for static / reduced-motion / enlarged-text so it never carries meaning alone.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: .001 });
  const showProgress = mode !== 'static' && !largeText;
  // The header floats over the opening only at the very top of the page. As soon as the page moves,
  // content would pass beneath a transparent bar, so it turns solid. Solid is the CSS default, so
  // without script the bar is never see-through over text. Layout effect: no flash after hydration.
  useLayoutEffect(() => {
    if (!document.getElementById('inicio')) return;
    const root = document.documentElement;
    let frame = 0;
    const update = () => { frame = 0; root.dataset.heroOver = String(scrollY < 24); };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', schedule, { passive: true });
    return () => { removeEventListener('scroll', schedule); cancelAnimationFrame(frame); delete root.dataset.heroOver; };
  }, []);
  useEffect(() => {
    const details = menu.current;
    if (!details) return;
    const animations = new Set<Animation>();
    let closeVersion = 0;
    const cancel = () => {
      closeVersion++;
      animations.forEach(animation => animation.cancel()); animations.clear();
      delete details.dataset.closing;
    };
    const play = (target: HTMLElement, frames: Keyframe[], duration: number, delay = 0) => {
      const animation = target.animate(frames, { duration, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      animations.add(animation);
      const finish = () => animations.delete(animation);
      animation.addEventListener('finish', finish, { once: true });
      animation.addEventListener('cancel', finish, { once: true });
      return animation;
    };
    const open = () => {
      cancel();
      const nav = details.querySelector('nav');
      if (!details.open || mode === 'static' || document.hidden || !Element.prototype.animate || nav?.contains(document.activeElement)) return;
      const surface = details.querySelector<HTMLElement>('.menu-panel-surface');
      if (surface) play(surface, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], mode === 'desktop' ? 360 : 460);
      // Only the label moves inside its mask. Every native link box is already
      // accessible, and touching or focusing the menu resolves the labels now.
      details.querySelectorAll<HTMLElement>('.menu-label').forEach((label, index) => {
        play(label, [{ transform: 'translate(20px, 95%)', opacity: .6 }, { transform: 'translate(0, 0)', opacity: 1 }], mode === 'desktop' ? 420 : 480, index * 45);
      });
    };
    const toggleClose = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('summary') || !details.open || mode === 'static' || !Element.prototype.animate) return;
      event.preventDefault();
      // A second click reverses a pending close; native navigation and Escape
      // still close immediately. Only decorative paint waits for this exit.
      if (details.dataset.closing) { cancel(); open(); return; }
      cancel();
      const version = closeVersion;
      const surface = details.querySelector<HTMLElement>('.menu-panel-surface');
      if (!surface || document.hidden) { details.open = false; return; }
      details.dataset.closing = 'true';
      const exit = play(surface, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], 180);
      details.querySelectorAll<HTMLElement>('.menu-label').forEach(label => {
        play(label, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-65%)', opacity: .4 }], 150);
      });
      exit.finished.then(() => {
        if (version === closeVersion) { details.open = false; delete details.dataset.closing; }
      }).catch(() => { /* Focus or a repeated click resolves the current pose. */ });
    };
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menu.current?.open) {
        cancel();
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !details.contains(event.target)) { cancel(); details.open = false; }
    };
    const stabilize = (event: PointerEvent) => {
      if (details.dataset.closing && event.target instanceof Element && event.target.closest('summary')) return;
      cancel();
    };
    const visibility = () => {
      if (!document.hidden) return;
      const closing = Boolean(details.dataset.closing);
      cancel();
      if (closing) details.open = false;
    };
    // The open sheet spans the width under the header: once focus moves on past it, it closes so it
    // never covers the control that receives focus. No relatedTarget (a window switch, or Safari
    // blurring the summary on a link press) leaves it open.
    const leave = (event: FocusEvent) => {
      if (details.open && event.relatedTarget instanceof Node && !details.contains(event.relatedTarget)) { cancel(); details.open = false; }
    };
    details.addEventListener('focusout', leave);
    details.addEventListener('toggle', open);
    details.addEventListener('click', toggleClose);
    details.addEventListener('pointerdown', stabilize, { passive: true });
    details.addEventListener('focusin', cancel);
    document.addEventListener('visibilitychange', visibility);
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    return () => {
      const closing = Boolean(details.dataset.closing);
      cancel();
      if (closing) details.open = false;
      details.removeEventListener('focusout', leave);
      details.removeEventListener('toggle', open);
      details.removeEventListener('click', toggleClose);
      details.removeEventListener('pointerdown', stabilize);
      details.removeEventListener('focusin', cancel);
      document.removeEventListener('visibilitychange', visibility);
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', outside);
    };
  }, [mode]);
  return <header className="site-header" data-motion-mode={mode}><a className="brand-type" href="#inicio" aria-label="Codice — início" translate="no">codice<span className="brand-dot" aria-hidden="true" /></a>
    <nav className="header-nav" aria-label={navigationLabel}>{navigation.map(link => <a key={link.href} href={link.href}><span className="header-label-mask"><span className="header-label-roll"><span>{link.label}</span><span aria-hidden="true">{link.label}</span></span></span></a>)}</nav>
    <div className="header-actions">
      {/* Owner, 28/11/2026: WhatsApp stays only in #contato and in the floating button.
      <a className="header-cta" href={landing.contactHref} target="_blank" rel="noopener noreferrer">Vamos conversar <Arrow direction="external" /><span className="sr-only"> pelo WhatsApp de Fernando (abre em outra aba)</span></a> */}
      <details ref={menu} className="nav-menu"><summary aria-label="Menu de navegação"><span className="menu-strokes" aria-hidden="true"><i /><i /></span></summary>
        <nav aria-label={navigationLabel} data-lenis-prevent onClick={event => { if ((event.target as HTMLElement).closest('a') && menu.current) menu.current.open = false; }}><span className="menu-panel-surface" aria-hidden="true" />{menuLinks.map(link => <a key={link.href} href={link.href}><span className="menu-label-clip"><span className="menu-label">{link.label}</span></span><Arrow /></a>)}<p>{landing.menuNote}</p></nav>
      </details>
    </div>
    {showProgress && <motion.span className="header-progress" aria-hidden="true" style={{ scaleX: progress }} />}
  </header>;
}
