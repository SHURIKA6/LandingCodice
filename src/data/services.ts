import type { TeamMember } from './team';

/**
 * Authorized content for the "O que a gente faz" chapter (#servico).
 *
 * Each entry binds one socio (from team.ts) to one service the house offers, with a
 * striking one-line phrase. The mapping and the phrases were approved by the owner on
 * 23/10/2026; the services and their documented scope are listed in PRODUCT.md.
 *
 * The media of each panel is a capture of one public repository chosen by the owner
 * on 23/10/2026 (see public/services/manifest.json). It replaces the portrait photo
 * in this chapter only; public/team/ and the team scene stay untouched.
 * Do not infer new services, roles or specialties beyond this list.
 */
export interface ServiceRepository {
  readonly owner: string;
  readonly repo: string;
  readonly url: string;
  readonly captureType: 'github-repo-page' | 'github-pages-site';
  readonly print: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
}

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
  readonly repository: ServiceRepository;
  readonly scope?: ServiceScope;
  /** A real project capture shown instead of the repository print (owner, 28/11/2026). */
  readonly image?: { readonly src: string; readonly alt: string; readonly width: number; readonly height: number };
}

export const services = [
  {
    id: 'consultoria',
    memberId: 'fernando',
    side: 'left',
    kicker: 'Consultoria',
    phrase: 'Confusão se resolve conversando.',
    // Owner, 28/11/2026: Roger comes back to this chapter, in this frame, instead of the repository print.
    // It is a demonstration project for a proposal that was not contracted.
    image: { src: '/media/roger-shot.webp', alt: 'Página de serviços do site Roger Estética Automotiva, projeto demonstrativo.', width: 1440, height: 900 },
    repository: {
      owner: 'SHURIKA6',
      repo: 'minimal-api-dio',
      url: 'https://github.com/SHURIKA6/minimal-api-dio',
      captureType: 'github-repo-page',
      print: {
        src: '/services/panel-consultoria--minimal-api-dio.png',
        alt: 'Repositório minimal-api-dio de SHURIKA6 no GitHub',
        width: 1600,
        height: 1000,
      },
    },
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
    repository: {
      owner: 'Edu4rdo-Gobatto',
      repo: 'Cattle-counter',
      url: 'https://github.com/Edu4rdo-Gobatto/Cattle-counter',
      captureType: 'github-repo-page',
      print: {
        src: '/services/panel-software--cattle-counter.png',
        alt: 'Repositório Cattle-counter de Edu4rdo-Gobatto no GitHub',
        width: 1600,
        height: 1000,
      },
    },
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
    repository: {
      owner: 'vict0r-rafael',
      repo: 'Projeto-e-commerce',
      url: 'https://github.com/vict0r-rafael/Projeto-e-commerce',
      captureType: 'github-repo-page',
      print: {
        src: '/services/panel-site--projeto-e-commerce.png',
        alt: 'Repositório Projeto-e-commerce de vict0r-rafael no GitHub',
        width: 1600,
        height: 1000,
      },
    },
  },
  {
    id: 'assistencia',
    memberId: 'jose-vitor',
    side: 'right',
    kicker: 'Assistência técnica',
    phrase: 'Máquina parada é negócio parado. A gente volta ela pro trabalho.',
    scope: { text: 'Computadores e equipamentos de rede.' },
    repository: {
      owner: 'JoseVitor-net',
      repo: 'NetPulse',
      url: 'https://github.com/JoseVitor-net/NetPulse',
      captureType: 'github-repo-page',
      print: {
        src: '/services/panel-assistencia--netpulse.webp',
        alt: 'Repositório NetPulse de JoseVitor-net no GitHub',
        width: 1600,
        height: 1000,
      },
    },
  },
] as const satisfies readonly ServicePanel[];

export const servicesClosing = 'A gente junta o que o seu negócio precisa.' as const;
