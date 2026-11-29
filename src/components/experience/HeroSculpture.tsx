'use client';

import { motion, useTransform } from 'framer-motion';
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
    <motion.div className="hero-sculpture-parallax h-full w-full" style={mode === 'static' ? undefined : { x, y, rotate, scale }}>
      <motion.div className="hero-sculpture-pointer h-full w-full" style={mode === 'static' ? undefined : { x: pointerX, y: pointerY, rotate: pointerRotate }}>
        <div className="hero-sculpture-entry h-full w-full">
          <div className="hero-sculpture-float h-full w-full">
            <img className="h-full w-full object-contain" src="/brand/codice-sculpture-blue.webp" srcSet={sources} sizes={priority ? openingSizes : markSizes} alt="" width="800" height="800" loading="eager" decoding="async" draggable="false"
              fetchPriority={priority ? 'high' : undefined} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  </div>;
}
