import { preload } from 'react-dom';
import type { CSSProperties } from 'react';
import { openingContent as content, openingPhoto } from '../../data/opening';
import { Arrow } from './Arrow';
import { OpeningAnchor } from './OpeningAnchor';
import { OpeningBackdrop } from './OpeningBackdrop';
import { OpeningCopyMotion } from './OpeningCopyMotion';
import { OpeningSculpture } from './OpeningSculpture';
import { openingVisual } from './openingState';
import './opening.css';

/** Place of an element in the opening's entrance cascade (globals.css, "Entrances"). */
const step = (index: number) => ({ '--i': index }) as CSSProperties;

/** The float is a loop, so it can be stopped. A native checkbox read by CSS: it works without script. */
function SculpturePause() {
  return <label className="sculpture-pause absolute -right-2 -bottom-1 grid size-11 cursor-pointer place-items-center rounded-[50%] text-quiet hover:bg-mist hover:text-ink motion-reduce:hidden">
    <input type="checkbox" className="sr-only" aria-label="Pausar o movimento da logo" />
    <span className="sculpture-pause-icon h-3 w-2.5 [border-inline:3px_solid_currentColor]" aria-hidden="true" />
  </label>;
}

/**
 * First screen (#inicio), rebuilt on 05/11/2026 as one composed block: the eyebrow, the headline, one
 * sentence naming what Codice does and where and one text link, beside a single visual (the WhatsApp
 * button left on 28/11/2026). The visual is the owner's team photo once `openingPhoto` is set, and the
 * blue sculpture until then. The HTML is complete without script; the motion is the words' finite
 * entrance, the sculpture's arrival, float, scroll arc and pointer layers, and the photo's travel inside its
 * stable frame.
 * Since 28/11/2026 the words enter as one cascade (`.hero-line`, `.hero-fade`), in CSS alone.
 * The visual comes first in the DOM (it sits above the words on phones); every control follows in
 * reading order.
 */
export function Opening() {
  const photo = openingVisual(openingPhoto);
  // Same-origin only: openingVisual refuses any other source.
  if (photo) preload(photo.src, { as: 'image', fetchPriority: 'high' });

  return <section id="inicio" className="opening relative isolate flex min-h-[100svh] flex-col overflow-clip bg-paper pt-[var(--o-header)] text-ink" aria-labelledby="hero-title" data-visual={photo ? 'photo' : 'sculpture'}>
    <OpeningAnchor />
    <div className="opening-stage section-shell flex flex-1 flex-col justify-center gap-6 pt-5 pb-4 md:pb-10 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:pt-8 lg:pb-12 lg:[column-gap:clamp(48px,6vw,120px)]">
      <div className="opening-visual min-w-0 lg:col-start-2 lg:row-start-1 lg:grid lg:place-items-center lg:self-stretch">
        {photo
          ? <div className="opening-photo-frame relative mx-[calc(50%-50vw)] h-[clamp(160px,calc(100svh-560px),45svh)] w-[100vw] overflow-clip bg-mist lg:mx-0 lg:h-[min(calc(100svh-var(--o-header)-80px),860px)] lg:w-full">
            <OpeningBackdrop>
              <img className="opening-photo absolute inset-0 h-full w-full object-cover" src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
                style={{ objectPosition: photo.objectPosition }} decoding="async" fetchPriority="high" />
            </OpeningBackdrop>
          </div>
          : <div className="opening-sculpture relative aspect-[1] w-[160px] max-lg:mx-auto max-lg:[@media(max-height:700px)]:w-[112px] lg:w-[min(100%,340px,calc(100svh-var(--o-header)-160px))]"><OpeningSculpture priority /><SculpturePause /></div>}
      </div>

      <OpeningCopyMotion>
        {photo && <div className="opening-mark relative order-1 mt-7 aspect-[1] w-32 max-lg:self-center lg:order-[-1] lg:mt-0 lg:mb-5 lg:w-[clamp(128px,12svh,176px)]"><OpeningSculpture /><SculpturePause /></div>}
        <p className="eyebrow opening-eyebrow hero-fade text-[12px]" style={step(0)}>{content.eyebrow}</p>
        <h1 id="hero-title" className="opening-title flex flex-col mt-3.5 font-medium leading-[.94] tracking-[-.055em] text-[length:clamp(52px,min(17.4vw,20svh),96px)] md:text-[length:clamp(88px,min(15.6vw,18svh),168px)] lg:text-[length:clamp(56px,min(6.2vw,11.4svh),96px)]">
          {content.headline.map((line, index) => <span key={line}>
            <span className="opening-line hero-line block whitespace-nowrap data-[accent=true]:text-blue" data-accent={index === content.headline.length - 1} style={step(index + 1)}>{line}</span>{' '}
          </span>)}
        </h1>
        <p style={step(content.headline.length + 1)} className="opening-lede hero-fade mt-5 max-w-[40ch] text-[17px] leading-[1.5] text-pretty text-ink md:text-[19px] lg:mt-6 lg:max-w-[46ch] lg:text-[18px]">{content.lede}</p>
        <div style={step(content.headline.length + 2)} className="opening-actions hero-fade flex w-full flex-wrap items-center gap-x-8 gap-y-2 mt-7 lg:mt-8">
          {/* Owner, 28/11/2026: one WhatsApp button in #contato plus the floating one; the opening keeps its link.
          <a className="button button-primary opening-button" href={content.cta.href} target="_blank" rel="noopener noreferrer">
            {content.cta.label}<Arrow direction="external" /><span className="sr-only"> (abre em outra aba)</span>
          </a> */}
          <a className="text-link opening-link" href={content.secondary.href}>{content.secondary.label}<Arrow /></a>
        </div>
      </OpeningCopyMotion>
    </div>
  </section>;
}
