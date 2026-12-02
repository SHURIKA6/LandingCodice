'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useLargeText } from './experience/useLargeText';
import { useReducedPreference } from './experience/useReducedPreference';

const noSubscription = () => () => {};
/** The address as typed, decoded, without control or formatting characters that could break or spoof the line. */
const readAddress = () => {
  let path = location.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {
    // A malformed escape stays as it came.
  }
  path = path.replace(/[\p{Cc}\p{Cf}]/gu, '');
  if (path.length > 60) path = `${path.slice(0, 59)}…`;
  return location.origin + path;
};

/** The address that failed, read in the browser: the server only knows it reached the 404. */
export function CurrentAddress() {
  return <>{useSyncExternalStore(noSubscription, readAddress, () => '<este endereço>')}</>;
}

const stopEvents = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;

/**
 * The way back on a timer, like the team's other sites: once the terminal has printed, the visitor goes to the
 * start after a few seconds. Any touch, key or wheel stops it, and so does "Ficar aqui". It only counts with
 * script, without reduced motion or enlarged text, and while the tab is visible. Its line is reserved in the
 * HTML, so nothing shifts when it appears.
 */
const seconds = 8;

export function ReturnCountdown({ after, homeId }: { after: number; homeId: string }) {
  const reduced = useReducedPreference();
  const largeText = useLargeText();
  const [left, setLeft] = useState<number | 'waiting' | 'stopped' | 'cancelled'>('waiting');
  const allowed = !reduced && !largeText;

  useEffect(() => {
    if (!allowed) return;
    const begin = window.setTimeout(() => setLeft(current => (current === 'waiting' ? seconds : current)), after);
    return () => window.clearTimeout(begin);
  }, [allowed, after]);

  const counting = allowed && typeof left === 'number';
  useEffect(() => {
    if (!allowed || left === 'stopped' || left === 'cancelled') return;
    const stop = () => {
      // Focus on "Ficar aqui" would be lost with the button: it moves to the way home.
      if (document.activeElement?.hasAttribute('data-stay')) document.getElementById(homeId)?.focus();
      // Before the count shows, a gesture just cancels it; after, the line says it stopped.
      setLeft(current => (typeof current === 'number' ? 'stopped' : 'cancelled'));
    };
    for (const type of stopEvents) window.addEventListener(type, stop, { passive: true });
    return () => {
      for (const type of stopEvents) window.removeEventListener(type, stop);
    };
  }, [allowed, left, homeId]);

  useEffect(() => {
    if (!counting) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setLeft(current => (typeof current === 'number' ? current - 1 : current));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [counting]);

  useEffect(() => {
    if (left === 0) location.assign('/');
  }, [left]);

  // The live region speaks the start and the stop once, not every tick.
  return <p role="status" className="mt-4 flex min-h-11 flex-wrap items-center gap-x-5 text-[0.9375rem] text-[#d7deea]">
    {counting && <>
      <span>Voltando ao início em <span aria-hidden="true">{left}</span><span className="sr-only">{seconds}</span> s.</span>
      <button type="button" data-stay className="text-link text-paper decoration-[#ffffff55]" onClick={() => setLeft('stopped')}>Ficar aqui</button>
    </>}
    {allowed && left === 'stopped' && <span>Contagem parada.</span>}
  </p>;
}
