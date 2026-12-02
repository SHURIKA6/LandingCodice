import type { ReactNode } from 'react';
import { ClosingFoot } from './experience/ClosingFoot';
import { Header } from './experience/Header';
import { MotionChapter } from './experience/MotionChapter';
import { WhatsAppFloat } from './experience/WhatsAppFloat';
import { siteUrl } from '../data/site';
import { step } from './experience/revealItem';

/** Place of an element in the entrance cascade (globals.css, "Entrances"). */

/** Running text on the sheet: a reading measure and room between paragraphs. */
export const prose = 'max-w-[68ch] space-y-4 text-[1.0625rem] leading-[1.65] text-pretty [&_code]:rounded-[3px] [&_code]:bg-mist [&_code]:px-1 [&_code]:text-[.88em] [&_code]:[overflow-wrap:anywhere]';

/**
 * Frame of the reading pages (/about, /contact, /developers, /docs, /privacy and the 404), in the home's own visual: the
 * header, the title on the ink field, the content on the rounded sheet that rests on it, and the blue closing
 * with the wordmark. Only the title and its opening paragraph enter; the reading content stays still.
 */
export function Subpage({ title, lead, children, back = true, breadcrumb }: {
  title: ReactNode;
  lead: ReactNode;
  children: ReactNode;
  /** Off where the opening already carries its own way home (the 404). */
  back?: boolean;
  /** Name and path of the page ("Contato", "/contact"): emits BreadcrumbList JSON-LD, Início > page. Omit on noindex pages and the 404. */
  breadcrumb?: { name: string; path: string };
}) {
    const breadcrumbList = breadcrumb && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: breadcrumb.name, item: `${siteUrl}${breadcrumb.path}` },
    ],
  };
  return <>
    {breadcrumbList && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList).replace(/</g, '\\u003c') }} />}
    <Header away />
    <div className="reading-page flex min-h-[100svh] flex-col overflow-x-clip">
      <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col bg-ink">
        <div className="section-shell pt-[calc(var(--header)+20px)] pb-[calc(var(--sheet-radius)+32px)] text-paper md:pt-[calc(var(--header)+32px)] lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start lg:gap-x-20 lg:pb-[calc(var(--sheet-radius)+64px)]">
          {back && <p className="lg:col-span-2"><a className="text-link decoration-[#ffffff55]" href="/">Voltar para o início</a></p>}
          <h1 className="hero-fade mt-8 text-[length:clamp(2.25rem,5.4vw,4.25rem)] font-medium text-balance [&_em]:text-blue-soft md:mt-12" style={step(0)}>{title}</h1>
          <div className={`hero-fade mt-5 max-w-[52ch] text-[1.0625rem] leading-[1.6] text-pretty text-[#d7deea] lg:justify-self-end ${back ? 'lg:mt-14' : 'lg:mt-14 lg:self-center'}`} style={step(1)}>{lead}</div>
        </div>
        <div className="relative z-[1] mt-[calc(-1*var(--sheet-radius))] flex-1 rounded-t-[var(--sheet-radius)] bg-paper pt-12 pb-16 lg:pt-20 lg:pb-28">
          <div className="section-shell">{children}</div>
        </div>
      </main>
      <MotionChapter id="rodape" settle="end" className="contact-section overflow-visible pt-[clamp(24px,5svh,64px)] text-white [&>.chapter-surface-clip]:max-h-full">
        <div className="section-shell flex flex-col"><ClosingFoot away /></div>
      </MotionChapter>
    </div>
    <WhatsAppFloat />
  </>;
}
