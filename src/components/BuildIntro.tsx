'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnimationEvent, CSSProperties } from 'react';
import { Terminal } from './Terminal';
import { deployLog, deployLogEnd } from './deployLog';
import { useLargeText } from './experience/useLargeText';
import { useReducedPreference } from './experience/useReducedPreference';

/** An audio context, or null where the browser has none to give. */
const openAudio = () => {
  try {
    return new AudioContext();
  } catch {
    return null;
  }
};

/** A key press: a few milliseconds of filtered noise. */
function click(audio: AudioContext, noise: AudioBuffer, at: number, level = 0.12) {
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  source.buffer = noise;
  filter.type = 'bandpass';
  filter.frequency.value = 2600 + Math.random() * 1400;
  gain.gain.setValueAtTime(level, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.035);
  source.connect(filter).connect(gain).connect(audio.destination);
  source.start(at);
  source.stop(at + 0.04);
}

/** A soft tone: the tick of a passed step, or a note of the launch chord. */
function tone(audio: AudioContext, frequency: number, at: number, length = 0.12, level = 0.05) {
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(level, at + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(at);
  oscillator.stop(at + length + 0.02);
}

/** The delay before the first line (globals.css, "Terminal"). */
const terminalStart = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--terminal-start')) || 400;

/** Schedules the sound of every line still to come, `elapsed` ms into the run (start delay included). */
function score(audio: AudioContext | null, elapsed: number) {
  if (!audio) return;
  try {
    const start = terminalStart();
    const noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * 0.04), audio.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const now = audio.currentTime;
    /** Plays a sound `ms` into the run, unless that moment has already passed. */
    const at = (ms: number, play: (time: number) => void) => {
      if (ms >= elapsed) play(now + 0.01 + (ms - elapsed) / 1000);
    };
    for (const line of deployLog) {
      const shown = start + line.at;
      if (line.sound === 'type') {
        // The command is typed: one key every 40 ms before it shows.
        for (let key = 14; key > 0; key--) at(shown - key * 40, time => click(audio, noise, time));
      } else if (line.sound === 'tick') {
        at(shown, time => tone(audio, 880, time));
      } else if (line.sound === 'chord') {
        [523.25, 659.25, 783.99].forEach((frequency, note) => at(shown + note * 70, time => tone(audio, frequency, time, 0.7, 0.05)));
      }
    }
  } catch {
    // Sound is a bonus: a browser that refuses it keeps the build silent.
  }
}

type Phase = 'open' | 'leaving' | 'closed';
/** Sent by "Rodar de novo" (ReplayIntro) to bring the layer back. */
const replayEvent = 'devs-intro-replay';
const leaveEvents = ['wheel', 'touchmove'] as const;

/**
 * The opening of /devs, like the intro of the team's other sites: a full-screen terminal runs the site's build
 * and its production deploy, and right after "Launched" it rises and leaves the credits page as if it had just
 * gone live. It is in the server HTML but shown only by CSS with motion allowed, hidden by <noscript> and by
 * enlarged text, and it leaves on its own at the end of the log even before script runs. With script: "Com
 * som" (keys and tones made on the spot, nothing before the click), "Pular", Escape, the wheel, a swipe or focus
 * moving outside make it leave at once; "Rodar de novo" brings it back. Its log is aria-hidden: decoration, gone
 * once the deploy is done.
 */
const control = 'text-link text-paper decoration-[#ffffff55]';

export function BuildIntro() {
  const reduced = useReducedPreference();
  const largeText = useLargeText();
  const [run, setRun] = useState(0);
  const [phase, setPhase] = useState<Phase>('open');
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const skipButton = useRef<HTMLButtonElement>(null);
  const scoreNextRun = useRef(false);
  const controls = !reduced && !largeText;

  const silence = useCallback(() => {
    void audio.current?.close();
    audio.current = null;
  }, []);

  /** Milliseconds into this run, or Infinity once every line has printed. */
  const elapsed = useCallback(() => {
    // The last line's animation is the clock: it runs (delay included) until the whole log has printed. The
    // first line's would stop at its own end, a few hundred ms in, and pin the log to its top.
    const last = log.current?.querySelector('.terminal-line[data-last]')?.getAnimations()[0];
    if (!last || last.playState === 'finished') return Infinity;
    return Number(last.currentTime ?? 0);
  }, []);

  const leave = useCallback(() => {
    silence();
    setPhase(current => (current === 'open' ? 'leaving' : current));
    // The credits wait for the natural end; leaving early lets them enter now.
    document.documentElement.dataset.devsIntro = 'left';
  }, [silence]);

  // Like a real terminal, the newest line stays at the bottom of the screen.
  useEffect(() => {
    if (phase !== 'open') return;
    let frame = 0;
    const follow = () => {
      const box = log.current;
      if (box) {
        const time = elapsed();
        const start = terminalStart();
        const lines = box.querySelectorAll<HTMLElement>('.terminal-line');
        let latest = lines.length - 1;
        if (time !== Infinity) latest = deployLog.findLastIndex(line => start + line.at <= time);
        const line = lines[Math.max(0, latest)];
        // Both offsets count from the fixed layer, so the box's own offset (controls, padding) comes off.
        if (line) box.scrollTop = Math.max(0, line.offsetTop - box.offsetTop + line.offsetHeight - box.clientHeight);
      }
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(frame);
  }, [phase, run, elapsed]);

  // While it is up, the wheel, a swipe, Escape or focus outside it hand the page back.
  useEffect(() => {
    if (phase !== 'open' || !controls) return;
    const escape = (event: KeyboardEvent) => event.key === 'Escape' && leave();
    const focus = (event: FocusEvent) => {
      if (!layer.current?.contains(event.target as Node)) leave();
    };
    for (const type of leaveEvents) window.addEventListener(type, leave, { passive: true });
    window.addEventListener('keydown', escape);
    document.addEventListener('focusin', focus);
    return () => {
      for (const type of leaveEvents) window.removeEventListener(type, leave);
      window.removeEventListener('keydown', escape);
      document.removeEventListener('focusin', focus);
    };
  }, [phase, controls, leave]);

  // A replay starts with focus on "Pular" and, with the sound on, scores itself once the lines have mounted.
  useEffect(() => {
    if (run === 0) return;
    skipButton.current?.focus();
    if (!scoreNextRun.current) return;
    scoreNextRun.current = false;
    score(audio.current, elapsed());
  }, [run, elapsed]);

  useEffect(() => silence, [silence]);

  const ended = (event: AnimationEvent) => {
    if (event.target !== layer.current || !['intro-out', 'intro-leave'].includes(event.animationName)) return;
    const hadFocus = layer.current?.contains(document.activeElement);
    setPhase('closed');
    if (hadFocus) document.getElementById('conteudo')?.focus({ preventScroll: true });
  };

  const toggleSound = () => {
    if (sound) {
      silence();
      setSound(false);
      return;
    }
    setSound(true);
    audio.current = openAudio();
    score(audio.current, elapsed());
  };

  const replay = () => {
    silence();
    if (sound) {
      audio.current = openAudio();
      scoreNextRun.current = true;
    }
    delete document.documentElement.dataset.devsIntro;
    scrollTo(0, 0);
    setPhase('open');
    setRun(current => current + 1);
  };

  const replayRef = useRef(replay);
  replayRef.current = replay;
  useEffect(() => {
    const listener = () => replayRef.current();
    window.addEventListener(replayEvent, listener);
    return () => window.removeEventListener(replayEvent, listener);
  }, []);

  if (phase === 'closed') return null;
  return <div
    key={run}
    ref={layer}
    className="devs-intro fixed inset-0 z-[90] flex-col bg-ink text-paper"
    style={{ '--intro-end': `${deployLogEnd}ms` } as CSSProperties}
    data-leaving={phase === 'leaving' || undefined}
    onAnimationEnd={ended}
  >
    <div className="section-shell flex min-h-0 flex-1 flex-col pt-4 pb-6 md:pt-8 md:pb-10">
      {controls && <p className="flex justify-end gap-x-7">
        <button type="button" aria-pressed={sound} onClick={toggleSound} className={`${control} gap-2.5 aria-pressed:decoration-current`}>
          <span aria-hidden="true" className={`inline-block size-2.5 rounded-full border border-current ${sound ? 'bg-current' : ''}`} />Com som
        </button>
        <button ref={skipButton} type="button" onClick={leave} className={control}>Pular</button>
      </p>}
      <div ref={log} aria-hidden="true" className="mt-4 min-h-0 flex-1 overflow-hidden">
        <Terminal lines={deployLog} />
      </div>
    </div>
  </div>;
}

/** "Rodar de novo", in the page's opening: brings the intro back. Only with script and motion. */
export function ReplayIntro() {
  const reduced = useReducedPreference();
  const largeText = useLargeText();
  if (reduced || largeText) return null;
  return <p className="mt-4">
    <button type="button" onClick={() => window.dispatchEvent(new Event(replayEvent))} className={control}>Rodar de novo</button>
  </p>;
}
