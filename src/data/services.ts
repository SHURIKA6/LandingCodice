import type { TeamMember } from './team';

/**
 * Authorized content for the "O que a gente faz" chapter (#servico).
 *
 * Each entry binds one socio (from team.ts) to one service the house offers, with a
 * striking one-line phrase. The mapping and the phrases were approved by the owner on
 * 23/10/2026; the services and their documented scope are listed in PRODUCT.md.
 *
 * Each panel shows one capture of a project chosen by the owner. Do not infer new
 * services, roles or specialties beyond this list.
 */

/**
 * What the service covers, in documented facts only (05/11/2026): the package's own inclusions, the
 * Corretor case and Assistência técnica v1. A service with nothing documented has no scope line.
 */
export interface ServiceScope {
  readonly text: string;
  readonly link?: { readonly label: string; readonly href: string };
}

export interface ServicePanel {
  readonly id: string;
  readonly memberId: TeamMember['id'];
  readonly side: 'left' | 'right';
  readonly kicker: string;
  readonly phrase: string;
  readonly scope?: ServiceScope;
  readonly image: { readonly src: string; readonly alt: string; readonly width: number; readonly height: number };
}

export const services = [
  {
    id: 'consultoria',
    memberId: 'fernando',
    side: 'left',
    kicker: 'Consultoria',
    phrase: 'Confusão se resolve conversando.',
    // Owner, 28/11/2026: Roger comes back to this chapter, in this frame.
    // It is a demonstration project for a proposal that was not contracted.
    image: { src: '/media/roger-shot.webp', alt: 'Página de serviços do site Roger Estética Automotiva, projeto demonstrativo.', width: 1440, height: 900 },
  },
  {
    id: 'software',
    memberId: 'eduardo',
    side: 'right',
    kicker: 'Software personalizado',
    phrase: 'Software do tamanho do seu processo. Nem um clique a mais.',
    scope: {
      text: 'Como o Corretor: site e sistema imobiliário com catálogo e área de gestão.',
      // Owner, 28/11/2026: the Corretor is live for Imobiliária Lucas Gobatto.
      link: { label: 'Ver o site', href: 'https://www.lucasgobattoimoveis.com.br/' },
    },
    image: { src: '/media/corretor-site.webp', alt: 'Página inicial do site da Imobiliária Lucas Gobatto, feito com o Corretor: imóveis em Juara-MT, com catálogo e filtros de busca.', width: 1440, height: 900 },
  },
  {
    id: 'site',
    memberId: 'victor',
    side: 'left',
    kicker: 'Site profissional',
    phrase: 'Seu trabalho é bom. O site só precisa mostrar isso.',
    // Owner, 28/11/2026: Nexfort Capital is also the house's project and takes this frame from Roger.
    // On that date the site's own footer called it a demonstration preview, pending the client's validation.
    image: { src: '/media/nexfort-shot.webp', alt: 'Página inicial do site da Nexfort Capital, consultoria financeira em Sinop, em prévia de demonstração.', width: 1440, height: 900 },
    scope: {
      text: 'Uma página com até seis seções, adaptada ao celular e ao computador.',
      link: { label: 'Como começar', href: '#pacote' },
    },
  },
  {
    id: 'assistencia',
    memberId: 'jose-vitor',
    side: 'right',
    kicker: 'Assistência técnica',
    phrase: 'Máquina parada é negócio parado. A gente volta ela pro trabalho.',
    scope: { text: 'Computadores e equipamentos de rede.' },
    // Capture of the NetPulse repository (see public/services/manifest.json).
    image: { src: '/services/panel-assistencia--netpulse.webp', alt: 'Repositório NetPulse de JoseVitor-net no GitHub', width: 1600, height: 1000 },
  },
] as const satisfies readonly ServicePanel[];

export const servicesClosing = 'A gente junta o que o seu negócio precisa.' as const;
