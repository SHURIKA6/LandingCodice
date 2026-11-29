'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { teamMembers } from '../../data/team';
import { Arrow } from './Arrow';
import { PersonCard } from './PersonCard';
import { mobileStoryStops, getMobileStoryFrame } from './mobilePortraitMotion';
import { useMotionMode } from './useMotionMode';
import type { MotionMode } from './useMotionMode';
import type { PortraitSceneProps } from './PortraitScene';
import { usePointerMotion } from './usePointerMotion';
import './mobile-hero.css';

const portraits = teamMembers.map(member => member.portrait.src);

function PortraitProgress({ progress, active }: { progress: MotionValue<number>; active: number }) {
  return <div className="portrait-progress mb-5 w-[260px] max-w-[30%]" aria-hidden="true">
    <div className="portrait-progress-rail"><div className="portrait-progress-track h-0.5 overflow-hidden bg-line [&>span]:block [&>span]:h-full [&>span]:origin-left [&>span]:bg-blue"><motion.span style={{ scaleX: progress }} /></div>
      <div className="portrait-progress-stops">{teamMembers.map((member, index) => <span key={member.id} data-reached={active >= index} data-active={active === index} />)}</div>
    </div>
    <div className="portrait-progress-caption"><div className="portrait-progress-names mt-2 flex justify-between gap-3 text-[10px] tracking-[.015em] text-quiet">{teamMembers.map((member, index) => <span key={member.id} data-active={active === index}>{member.firstName}</span>)}</div>
      <span className="portrait-counter"><span className="portrait-counter-mask"><span className="portrait-counter-roll" style={{ transform: `translateY(-${active * 100}%)` }}>{teamMembers.map((member, index) => <span key={member.id}>{String(index + 1).padStart(2, '0')}</span>)}</span></span><span> / {String(teamMembers.length).padStart(2, '0')}</span></span>
    </div>
  </div>;
}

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
  const [textEnlarged, setTextEnlarged] = useState(false);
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
  const progress = mode === 'mobile-story' ? mobileProgress : desktopProgress;
  const projectArrowY = useTransform(progress, [0, 1], [0, 10]);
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

  useLayoutEffect(() => {
    const root = hero.current;
    if (!root) return;
    const measure = () => {
      const kicker = root.querySelector<HTMLElement>('.person-kicker');
      if (!kicker) return;
      const style = getComputedStyle(kicker);
      const authoredSize = parseFloat(style.getPropertyValue('--person-kicker-size'));
      const largeText = parseFloat(style.fontSize) > authoredSize * 1.25;
      document.documentElement.toggleAttribute('data-large-text', largeText);
      setTextEnlarged(largeText);
      setStoryFits(!largeText && root.clientWidth > 0 && innerHeight >= 560);
    };
    // Text enlargement changes the observed name layout when flow is enabled.
    // Measure outside observer delivery so WebKit can finish the current layout
    // without reporting a resize loop. This schedules work only on resize.
    let measureFrame = 0;
    const scheduleMeasure = () => {
      if (measureFrame) return;
      measureFrame = requestAnimationFrame(() => { measureFrame = 0; measure(); });
    };
    const observer = new ResizeObserver(scheduleMeasure);
    root.querySelectorAll('.person-kicker, .person-name').forEach(node => observer.observe(node));
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    measure();
    return () => {
      observer.disconnect(); cancelAnimationFrame(measureFrame);
      window.removeEventListener('resize', scheduleMeasure);
      document.documentElement.removeAttribute('data-large-text');
    };
  }, [mode]);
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
    let current = true;
    import('./PortraitScene').then(module => { if (current) setScene(() => module.default); }).catch(() => { if (current) sceneError(); });
    return () => { current = false; };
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
        {(enhanced || mode === 'mobile-story') && <PortraitProgress progress={progress} active={active} />}
        <div className="hero-bottom flex items-center justify-between gap-6 border-t border-t-line pt-5"><a className="hero-project-link inline-flex min-h-11 items-center gap-8 text-[14px] font-semibold hover:text-blue [&_svg]:size-[22px]" href="#servico">Conheça o que fazemos <motion.span className="hero-project-arrow" aria-hidden="true" style={mode === 'static' ? undefined : { y: projectArrowY }}><Arrow direction="down" /></motion.span></a></div>
      </div></div>
    </div>
  </section>;
}
