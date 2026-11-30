import { landing } from './landing';

/**
 * First screen (#inicio), decided by the owner on 05/11/2026 and refocused on
 * 30/11/2026: a client-facing value proposal, not a team intro. The team stage
 * (#a-gente) now closes the page before the footer; the opening must explain
 * what Codice does and proposes. Nothing loads from another origin. People,
 * roles and contacts live in team.ts and site.ts, never here.
 */
export const openingContent = {
  eyebrow: 'Soluções digitais e tecnologia sob medida',
  headline: ['Sites, sistemas', 'e tecnologia', 'para crescer.'],
  lede: 'Tiramos a operação do improviso: presença digital profissional para atrair clientes, sistemas sob medida para organizar o trabalho e suporte para manter computadores e redes funcionando em todo o Mato Grosso.',
  pillars: [
    { title: 'Sites profissionais', text: 'Presença clara para atrair clientes.' },
    { title: 'Sistemas sob medida', text: 'Organização do jeito do negócio.' },
    { title: 'Consultoria técnica', text: 'Decisões sem improviso.' },
    { title: 'Suporte e redes', text: 'Estrutura funcionando.' },
  ],
  cta: { label: 'Vamos conversar no WhatsApp', href: landing.contactHref },
} as const;

export type OpeningPhoto = {
  /** A same-origin path under /team/, saved and recorded as AGENTS.md (05/11/2026) describes. */
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  /** CSS object-position that keeps every face inside the frame at rest. */
  readonly objectPosition: string;
};

/**
 * Real team photo chosen by the owner on 05/11/2026; null until the owner sends it.
 * While it is null the blue sculpture is the opening's visual.
 */
export const openingPhoto: OpeningPhoto | null = null;
