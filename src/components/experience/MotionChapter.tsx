'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { useMotionMode } from './useMotionMode';
import './mobile-chapters.css';
import './chapter-choreography.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** The section stays in document flow; only its painted field, process rule and final word follow the
 *  scroll. Titles and text blocks enter once through Reveal.tsx (28/11/2026). */
export function MotionChapter({ children, className, id, labelledBy, settle = 'start' }: {
  children: ReactNode;
  className: string;
  id: string;
  labelledBy?: string;
  /** 'end' is for a last chapter shorter than the screen: its top never reaches the usual mark. */
  settle?: 'start' | 'end';
}) {
  const section = useRef<HTMLElement>(null);
  const mode = useMotionMode();
  const { scrollYProgress, scrollY } = useScroll({ target: section, offset: ['start end', settle === 'end' ? 'end end' : 'start 20%'] });
  const radius = useTransform(scrollYProgress, [0, 1], [64, 0]);

  useEffect(() => {
    const root = section.current;
    if (!root || mode === 'static' || !('IntersectionObserver' in window)) return;
    const mobile = mode !== 'desktop';
    const written = new Map<HTMLElement, Map<string, string>>();
    const largeText = () => document.documentElement.hasAttribute('data-large-text');
    const write = (target: HTMLElement, property: string, value: number) => {
      const next = String(Math.round(value * 1000) / 1000);
      let properties = written.get(target);
      if (!properties) { properties = new Map(); written.set(target, properties); }
      if (properties.get(property) === next) return;
      properties.set(property, next); target.style.setProperty(property, next);
    };
    // Declarative wordmark (FooterWord.tsx, 30/11/2026): the letters already exist in React,
    // so no manual createElement/replaceWith runs here. SSR shows the plain word.
    const word = root.querySelector<HTMLElement>('.footer-word[aria-hidden="true"]');
    const letters: HTMLElement[] = word ? Array.from(word.querySelectorAll<HTMLElement>('.footer-letter')) : [];

    let pointerFrame = 0;
    let pointerPosition = 0;
    // Cached per-letter boxes: pointermove then reads no layout, only the cached centers.
    let letterBoxes: { left: number; width: number }[] = [];
    const cacheLetterBoxes = () => {
      if (!word || !letters.length) return;
      letterBoxes = letters.map(letter => {
        const rect = letter.getBoundingClientRect();
        return { left: rect.left, width: rect.width };
      });
    };
    const resetWordPointer = () => {
      cancelAnimationFrame(pointerFrame); pointerFrame = 0;
      letters.forEach(letter => { write(letter, '--letter-lift', 0); write(letter, '--letter-tilt', 0); });
    };
    const updateWordPointer = () => {
      pointerFrame = 0;
      if (!word || document.hidden || largeText() || root.contains(document.activeElement)) return;
      if (letterBoxes.length !== letters.length) cacheLetterBoxes();
      letterBoxes.forEach((box, index) => {
        const distance = pointerPosition - (box.left + box.width / 2);
        const reach = Math.max(100, box.width * 1.6);
        const influence = Math.max(0, 1 - Math.abs(distance) / reach);
        write(letters[index], '--letter-lift', influence * 18);
        write(letters[index], '--letter-tilt', distance / reach * influence * 3);
      });
    };
    const moveWordPointer = (event: PointerEvent) => {
      if (mobile || event.pointerType !== 'mouse' || Number(word?.style.getPropertyValue('--word-progress')) < .98) return;
      pointerPosition = event.clientX;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(updateWordPointer);
    };
    word?.addEventListener('pointermove', moveWordPointer);
    word?.addEventListener('pointerleave', resetWordPointer);
    window.addEventListener('blur', resetWordPointer);

    const process = root.querySelector<HTMLOListElement>('.process ol');
    process?.setAttribute('data-process-motion', 'true');
    process?.setAttribute('data-process-axis', mobile ? 'vertical' : 'horizontal');
    const processScreen = process?.closest<HTMLElement>('.process');

    const visible = new Set<HTMLElement>();
    const targets = [process, word].filter((node): node is HTMLElement => !!node);
    const updateEntry = () => {
      if (document.hidden || largeText()) return;
      write(root, '--chapter-entry', clamp(scrollYProgress.get()));
    };
    const update = () => {
      if (document.hidden || largeText()) return;
      const viewport = window.innerHeight;
      // Read every relevant rect before performing any style write.
      const bounds = new Map(Array.from(visible, target => [target, target.getBoundingClientRect()] as const));
      if (process && bounds.has(process)) {
        const rect = bounds.get(process)!;
        // The process is one screen (28/11/2026): the rule follows it and is complete as it settles. The steps
        // themselves enter once through Reveal.tsx.
        const top = processScreen ? processScreen.getBoundingClientRect().top : rect.top;
        const progress = clamp((viewport * .7 - top) / (viewport * .6));
        write(process, '--process-progress', progress);
      }
      if (word && bounds.has(word)) {
        const rect = bounds.get(word)!;
        const progress = clamp((viewport * .95 - rect.top) / Math.max(80, Math.min(viewport * .4, rect.height * .75)));
        if (progress < .98) resetWordPointer();
        else if (!letterBoxes.length || letterBoxes.length !== letters.length) cacheLetterBoxes();
        letters.forEach((letter, index) => write(letter, '--letter-progress', clamp((progress - index * .045) / (1 - index * .045))));
        write(word, '--word-progress', progress);
      }
    };
    const localObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target as HTMLElement); else visible.delete(entry.target as HTMLElement);
      }); update();
    }, { rootMargin: '120px 0px' });
    targets.forEach(target => localObserver.observe(target));
    const resizeObserver = new ResizeObserver(() => { cacheLetterBoxes(); updateEntry(); update(); });
    targets.forEach(target => resizeObserver.observe(target));
    const stopEntry = scrollYProgress.on('change', updateEntry);
    const stopScroll = scrollY.on('change', update);
    const stabilize = () => { resetWordPointer(); };
    const visibility = () => { if (document.hidden) stabilize(); else { updateEntry(); update(); } };
    const textObserver = new MutationObserver(() => {
      root.dataset.choreography = String(!largeText());
      if (largeText()) stabilize(); else { updateEntry(); update(); }
    });
    textObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-large-text'] });
    root.dataset.choreography = String(!largeText()); updateEntry();
    document.addEventListener('visibilitychange', visibility);
    root.addEventListener('focusin', stabilize); root.addEventListener('pointerdown', stabilize, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      localObserver.disconnect(); resizeObserver.disconnect(); textObserver.disconnect();
      stopEntry(); stopScroll(); stabilize();
      word?.removeEventListener('pointermove', moveWordPointer);
      word?.removeEventListener('pointerleave', resetWordPointer);
      window.removeEventListener('blur', resetWordPointer);
      document.removeEventListener('visibilitychange', visibility);
      root.removeEventListener('focusin', stabilize); root.removeEventListener('pointerdown', stabilize);
      window.removeEventListener('resize', update); delete root.dataset.choreography;
      process?.removeAttribute('data-process-motion'); process?.removeAttribute('data-process-axis');
      written.forEach((properties, target) => properties.forEach((_, property) => target.style.removeProperty(property)));
    };
  }, [mode, scrollY, scrollYProgress]);

  return <m.section ref={section} id={id} aria-labelledby={labelledBy}
    className={`${className} motion-chapter`} data-motion={mode !== 'static'} data-motion-mode={mode}
    style={mode === 'static' ? undefined : { borderTopLeftRadius: radius, borderTopRightRadius: radius }}>
    <div className="chapter-surface-clip" aria-hidden="true"><div className="chapter-seam" /><div className="chapter-surface" /></div>
    {children}
  </m.section>;
}
