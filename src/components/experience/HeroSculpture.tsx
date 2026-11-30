'use client';

import { m, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import type { MotionMode } from './useMotionMode';
import './hero-sculpture.css';

/* Narrower copies of the same artwork; the 800px file stays as `src`. `sizes` is the slot width (set in
   Opening.tsx and opening.css) plus a small margin for the float and the scroll arc: 170px lets a 3x
   phone take the 520px file. */
const sources = [360, 520, 680].map(width => `/brand/codice-sculpture-blue-${width}.webp ${width}w`)
  .concat('/brand/codice-sculpture-blue.webp 800w').join(', ');
const openingSizes = '(min-width: 1024px) 360px, (max-height: 700px) 122px, 170px';
const markSizes = '192px';
/* The two letters, cut from the same artwork by scripts/split-sculpture.mjs, only for the opening's join
   (hero-sculpture.css). Stacked, they are the artwork; at rest they are hidden and the image above shows. */
const part = (side: 'left' | 'right') => [360, 680].map(width => `/brand/codice-sculpture-blue-${side}-${width}.webp ${width}w`).join(', ');
const parts = { left: part('left'), right: part('right') };

/* Owner, 28/11/2026: "nao tem como transformar eles em liquido???". Each letter flies in twice, stacked: a
   liquid copy, baked once by scripts/split-sculpture.mjs --liquid (noise ripples the letter and its edges
   melt into drops), and the solid letter, which fades in over it as the two lock (hero-sculpture.css). The
   page runs no filter: the flight, the wobble and the fades are compositor work. The liquid file is 30%
   larger than the letter, so its image reaches 15% past each side of the letter's box. */
const liquidSources = (side: 'left' | 'right') => [360, 680].map(width => `/brand/codice-sculpture-blue-${side}-liquid-${width}.webp ${Math.round(width * 1.3)}w`).join(', ');
const liquidSizes = { opening: '(min-width: 1024px) 468px, (max-height: 700px) 159px, 221px', mark: '250px' };

/** The former decorative mark returns as a raster; it needs no extra canvas. */
export function HeroSculpture({ mode, scrollY, pointerX, pointerY, priority = false }: {
  mode: MotionMode;
  scrollY: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  priority?: boolean;
}) {
  // A finite arc hands the opening to the portraits. It is entirely determined
  // by scroll, so returning to the opening recomposes the original object.
  const x = useTransform(scrollY, [0, 240, 580], [0, -12, -24]);
  const y = useTransform(scrollY, [0, 240, 580], [0, -8, -28]);
  const rotate = useTransform(scrollY, [0, 240, 580], [0, 18, -12]);
  const scale = useTransform(scrollY, [0, 240, 580], [1, 1.06, .94]);
  const pointerRotate = useTransform(pointerX, [-11, 11], [-5, 5]);
  return <div className="hero-sculpture h-full w-full" aria-hidden="true" data-motion-mode={mode}>
    <m.div className="hero-sculpture-parallax h-full w-full" style={mode === 'static' ? undefined : { x, y, rotate, scale }}>
      <m.div className="hero-sculpture-pointer h-full w-full" style={mode === 'static' ? undefined : { x: pointerX, y: pointerY, rotate: pointerRotate }}>
        <div className="hero-sculpture-entry h-full w-full">
          <div className="hero-sculpture-float relative h-full w-full">
            <img className="hero-sculpture-rest h-full w-full object-contain" src="/brand/codice-sculpture-blue.webp" srcSet={sources} sizes={priority ? openingSizes : markSizes} alt="" width="800" height="800" loading="eager" decoding="async" draggable="false"
              fetchPriority={priority ? 'high' : undefined} />
            {/* Parts only mount when motion runs: with reduced motion, enlarged text or no script only the
                rest paints, so no eager request fires for layers that stay invisible. */}
            {mode !== 'static' && (['left', 'right'] as const).map(side => <div key={side} className={`hero-sculpture-part hero-sculpture-part-${side} absolute inset-0 opacity-0`}>
              <img className="hero-sculpture-liquid absolute -inset-[15%] h-[130%] w-[130%] max-w-none object-contain" src={`/brand/codice-sculpture-blue-${side}-liquid-680.webp`} srcSet={liquidSources(side)}
                sizes={priority ? liquidSizes.opening : liquidSizes.mark} alt="" width="884" height="884" loading="eager" decoding="async" draggable="false" />
              <img className="hero-sculpture-solid absolute inset-0 h-full w-full object-contain" src={`/brand/codice-sculpture-blue-${side}-680.webp`} srcSet={parts[side]}
                sizes={priority ? openingSizes : markSizes} alt="" width="680" height="680" loading="eager" decoding="async" draggable="false" />
            </div>)}
          </div>
        </div>
      </m.div>
    </m.div>
  </div>;
}
