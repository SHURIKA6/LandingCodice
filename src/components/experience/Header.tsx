'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { m, useScroll, useSpring } from 'framer-motion';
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
/* Shared utilities for repeated links. The desktop link styles apply from 1025px; below that the nav is hidden. */
const headerLinkClass = 'min-[1025px]:flex min-[1025px]:min-h-11 min-[1025px]:items-center min-[1025px]:text-[12.5px] min-[1025px]:font-semibold min-[1025px]:uppercase min-[1025px]:tracking-[.1em] min-[1025px]:hover:text-blue';
const menuLinkClass = 'flex min-h-16 items-center justify-between gap-6 border-b border-b-line font-heading text-[26px] font-medium leading-[1.1] tracking-[-.04em] hover:text-blue [&_svg]:size-5.5';

/** `away`: on the reading pages the brand and the section links lead back to the home page. */
export function Header({ away = false }: { away?: boolean }) {
  const home = away ? '/' : '';
  const menu = useRef<HTMLDetailsElement>(null);
  const mode = useMotionMode();
  const largeText = useLargeText();
  // Orientation only: one 2px accent that fills as the page is read. Transform-only,
  // hidden for static / reduced-motion / enlarged-text so it never carries meaning alone.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: .001 });
  const showProgress = mode !== 'static' && !largeText;
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.site-header');
    if (!bar) return;
    const measure = () => document.documentElement.style.setProperty('--site-header-height', `${bar.getBoundingClientRect().height}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);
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
  return <header className="site-header fixed top-0 left-0 z-[50] flex h-20 w-full items-center justify-between gap-8 border-b border-b-line bg-paper px-[max(56px,calc((100%-1200px)/2))] py-0 [transition:background_.25s,border-color_.25s] md:max-[1201px]:px-10 max-md:h-18 max-md:gap-4 max-md:px-5" data-motion-mode={mode}><a className="brand-type" href={away ? '/' : '#inicio'} aria-label="Codice, início" translate="no">codice<span className="brand-dot mt-4 h-[7px] w-[7px] bg-blue" aria-hidden="true" /></a>
    <nav className="header-nav hidden min-[1025px]:flex min-[1025px]:items-center min-[1025px]:gap-[clamp(24px,3.2vw,52px)] min-[1025px]:ml-auto min-[1025px]:mr-0" aria-label={navigationLabel}>{navigation.map(link => <a key={link.href} href={`${home}${link.href}`} className={headerLinkClass}><span className="header-label-mask"><span className="header-label-roll"><span>{link.label}</span><span aria-hidden="true">{link.label}</span></span></span></a>)}</nav>
    <div className="header-actions flex items-center gap-7 min-[375px]:max-md:gap-4 max-[375px]:gap-2.5 min-[1025px]:hidden">
      {/* Owner, 28/11/2026: WhatsApp stays only in #contato and in the floating button.
      <a className="header-cta" href={landing.contactHref} target="_blank" rel="noopener noreferrer">Vamos conversar <Arrow direction="external" /><span className="sr-only"> pelo WhatsApp de Fernando (abre em outra aba)</span></a> */}
      <details ref={menu} className="nav-menu relative min-[1025px]:hidden"><summary aria-label="Menu de navegação" className="grid h-11 w-11 [list-style:none] place-items-center rounded-[50%] border border-line [background:transparent] [transition:background_.2s,border-color_.25s] hover:bg-mist [&::-webkit-details-marker]:hidden"><span className="menu-strokes flex w-[17px] flex-col gap-[5px] [&_i]:h-px [&_i]:w-full [&_i]:bg-current [&_i]:[transition:transform_.2s]" aria-hidden="true"><i /><i /></span></summary>
        <nav className="fixed inset-x-0 top-[var(--site-header-height,80px)] max-h-[calc(100svh-var(--site-header-height,80px))] overflow-y-auto overscroll-contain border-b border-b-line bg-paper px-10 pt-3 pb-8 min-[1201px]:px-[max(56px,calc((100%-1200px)/2))] max-md:top-[var(--site-header-height,72px)] max-md:max-h-[calc(100svh-var(--site-header-height,72px))] max-md:px-5 [box-shadow:0_20px_60px_#14203316]" aria-label={navigationLabel} data-lenis-prevent onClick={event => { if ((event.target as HTMLElement).closest('a') && menu.current) menu.current.open = false; }}><span className="menu-panel-surface" aria-hidden="true" />{menuLinks.map(link => <a key={link.href} href={`${home}${link.href}`} className={menuLinkClass}><span className="menu-label-clip"><span className="menu-label">{link.label}</span></span><Arrow /></a>)}<p className="mt-7 text-[13px] text-quiet">{landing.menuNote}</p></nav>
      </details>
    </div>
    {showProgress && <m.span className="header-progress" aria-hidden="true" style={{ scaleX: progress }} />}
  </header>;
}
