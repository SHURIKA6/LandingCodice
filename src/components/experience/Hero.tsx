'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { teamMembers } from '../../data/team';
import { PersonCard } from './PersonCard';
import { mobileStoryStops, getMobileStoryFrame } from './mobilePortraitMotion';
import { useMotionMode } from './useMotionMode';
import type { MotionMode } from './useMotionMode';
import { useLargeText } from './useLargeText';
import type { PortraitSceneProps } from './PortraitScene';
import { usePointerMotion } from './usePointerMotion';
import './mobile-hero.css';

const portraits = teamMembers.map(member => member.portrait.src);

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const anchor = useRef({ inside: false, index: 0 });
  const previousMode = useRef<MotionMode>('static');
  const hasEnhanced = useRef(false);
  const activeRef = useRef(0);
  const [failed, setFailed] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set());
  const [storyFits, setStoryFits] = useState(true);
  const textEnlarged = useLargeText();
  const baseMode = useMotionMode({ sceneFailed: failed });
  const mode = textEnlarged && baseMode === 'desktop' ? 'static'
    : baseMode === 'mobile-story' && (loaded.size < teamMembers.length || photoFailed || !storyFits) ? 'mobile-flow' : baseMode;
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [Scene, setScene] = useState<ComponentType<PortraitSceneProps> | null>(null);
  const [headerHeight, setHeaderHeight] = useState(72);
  const enhanced = mode === 'desktop';
  const pointer = usePointerMotion(stage, enhanced);
  const { scrollYProgress: desktopProgress } = useScroll({ target: hero, offset: ['start start', 'end end'] });
  const { scrollYProgress: mobileProgress } = useScroll({ target: story, offset: [headerHeight === 80 ? 'start 80px' : 'start 72px', 'end end'] });
  const updateActive = useCallback((index: number) => {
    // Motion samples scroll on the next frame, after the native scroll listener.
    // Keep the reading anchor in sync with the person that actually settled.
    anchor.current = { ...anchor.current, index };
    if (activeRef.current !== index) { activeRef.current = index; setActive(index); }
  }, []);
  const rememberAnchor = useCallback(() => {
    const root = previousMode.current === 'desktop' ? hero.current : story.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const inside = rect.top <= headerHeight + 1 && rect.bottom > headerHeight;
    let index = activeRef.current;
    if (previousMode.current === 'static' || previousMode.current === 'mobile-flow') {
      const cards = [...root.querySelectorAll<HTMLElement>('.person-card')];
      const distances = cards.map(node => Math.abs(node.getBoundingClientRect().top + node.offsetHeight / 2 - innerHeight / 2));
      index = distances.indexOf(Math.min(...distances));
    }
    anchor.current = { inside, index: Math.max(0, index) };
  }, [headerHeight]);
  const portraitReady = useCallback((index: number) => {
    rememberAnchor();
    setLoaded(current => current.has(index) ? current : new Set([...current, index]));
  }, [rememberAnchor]);
  const portraitError = useCallback(() => { rememberAnchor(); setPhotoFailed(true); }, [rememberAnchor]);
  useMotionValueEvent(desktopProgress, 'change', value => {
    if (mode === 'desktop') updateActive(Math.round(Math.max(0, Math.min(1, value)) * (teamMembers.length - 1)));
  });
  useMotionValueEvent(mobileProgress, 'change', value => {
    if (mode === 'mobile-story') updateActive(getMobileStoryFrame(value).activeIndex);
  });

  // The global LargeTextManager owns data-large-text; here only decide whether the
  // phone stage still fits (short viewports fall back to the reading flow).
  useLayoutEffect(() => {
    const root = hero.current;
    if (!root) return;
    const updateFits = () => {
      setStoryFits(!textEnlarged && root.clientWidth > 0 && innerHeight >= 560);
    };
    updateFits();
    window.addEventListener('resize', updateFits, { passive: true });
    return () => window.removeEventListener('resize', updateFits);
  }, [mode, textEnlarged]);
  useEffect(() => {
    const header = document.querySelector('.site-header');
    const resize = () => {
      rememberAnchor();
      const height = header?.getBoundingClientRect().height ?? 72;
      setHeaderHeight(height);
      document.documentElement.style.setProperty('--site-header-height', `${height}px`);
    };
    resize();
    const observer = new ResizeObserver(resize);
    if (header) observer.observe(header);
    window.addEventListener('scroll', rememberAnchor, { passive: true });
    window.addEventListener('resize', rememberAnchor, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', rememberAnchor); window.removeEventListener('resize', rememberAnchor); };
  }, [rememberAnchor]);

  useLayoutEffect(() => {
    const prior = previousMode.current;
    const firstEnhancement = mode !== 'static' && !hasEnhanced.current;
    if (mode !== 'static') hasEnhanced.current = true;
    previousMode.current = mode;
    // On initial hydration the browser owns reload/back-forward restoration.
    // A temporary SSR flow must not reinterpret that offset as another person.
    const syncActive = () => {
      const root = mode === 'desktop' ? hero.current : story.current;
      if (!root || (mode !== 'desktop' && mode !== 'mobile-story')) return;
      const inset = mode === 'mobile-story' ? headerHeight : 0;
      const start = root.getBoundingClientRect().top + scrollY - inset;
      const range = root.offsetHeight - (innerHeight - inset);
      const value = Math.max(0, Math.min(1, (scrollY - start) / Math.max(1, range)));
      updateActive(mode === 'desktop' ? Math.round(value * (teamMembers.length - 1)) : getMobileStoryFrame(value).activeIndex);
    };
    if (firstEnhancement || prior === mode || !anchor.current.inside || !story.current) {
      const frame = requestAnimationFrame(syncActive);
      return () => cancelAnimationFrame(frame);
    }
    const saved = anchor.current;
    const frame = requestAnimationFrame(() => {
      const root = mode === 'desktop' ? hero.current : story.current;
      if (!root) return;
      const start = root.getBoundingClientRect().top + scrollY - (mode === 'mobile-story' ? headerHeight : 0);
      const range = root.offsetHeight - (innerHeight - (mode === 'mobile-story' ? headerHeight : 0));
      const card = root.querySelectorAll<HTMLElement>('.person-card')[saved.index];
      const top = mode === 'mobile-story' || mode === 'desktop'
        ? start + range * (mode === 'desktop' ? saved.index / (teamMembers.length - 1) : mobileStoryStops()[saved.index])
        : card ? card.getBoundingClientRect().top + scrollY - headerHeight - 20 : scrollY;
      if (Number.isFinite(top)) scrollTo({ top, behavior: 'instant' });
      syncActive();
    });
    return () => cancelAnimationFrame(frame);
  }, [mode, headerHeight, updateActive]);

  useEffect(() => { if (!enhanced) setReady(false); }, [enhanced]);
  const sceneReady = useCallback(() => setReady(true), []);
  const sceneError = useCallback(() => { setReady(false); setFailed(true); }, []);
  useEffect(() => {
    if (!enhanced) return;
    const root = hero.current;
    if (!root) return;
    let current = true;
    const load = () => {
      import('./PortraitScene').then(module => { if (current) setScene(() => module.default); }).catch(() => { if (current) sceneError(); });
    };
    // Three.js (~150KB gzip) only travels the network when the visitor nears #a-gente,
    // instead of competing with the opening's LCP on hydration.
    if (!('IntersectionObserver' in window)) { load(); return () => { current = false; }; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { load(); observer.disconnect(); }
    }, { rootMargin: '400px 0px' });
    observer.observe(root);
    return () => { current = false; observer.disconnect(); };
  }, [enhanced, sceneError]);

  return <section ref={hero} className="people-hero relative pt-[80px] [--person-kicker-size:14px]" id="a-gente" aria-label="A gente"
    data-mode={enhanced ? 'scroll' : mode} data-motion-mode={mode} data-renderer={enhanced && ready ? 'three' : 'html'}>
    <div ref={stage} className="hero-sticky section-shell pt-[34px] pb-6">
      <div ref={story} className="people-story"><div className="people-stage">
        <div className="people-viewport relative"><div className="people-list">
          {teamMembers.map((member, index) => <PersonCard key={member.id} member={member} index={index} active={active === index} mode={mode} progress={mobileProgress} onReady={portraitReady} onError={portraitError} />)}
        </div>
          {enhanced && Scene && <div className="scene-container pointer-events-none absolute top-1/2 right-0 aspect-square w-[min(39.5%,460px)] [transform:translateY(-50%)]"><div className="scene-parallax h-full w-full"><Scene portraits={portraits} progress={desktopProgress} pointerX={pointer.x} pointerY={pointer.y} onReady={sceneReady} onError={sceneError} /></div></div>}
        </div>
      </div></div>
    </div>
  </section>;
}
