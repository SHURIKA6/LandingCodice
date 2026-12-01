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
  lede: 'Desenvolvimento sob medida, consultoria técnica e suporte de computadores e redes para negócios em todo o Mato Grosso.',
  cta: { label: 'Vamos conversar no WhatsApp', href: landing.contactHref },
} as const;

export type OpeningPhoto = {
  /** A same-origin path under /team/, saved and recorded as AGENTS.md ("Foto da equipe") describes. */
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
