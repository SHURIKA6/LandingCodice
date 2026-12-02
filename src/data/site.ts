export interface Founder {
  readonly id: 'fernando' | 'eduardo' | 'victor' | 'jose-vitor';
  readonly name: string;
  readonly githubHref?: string;
  readonly whatsappNumber: string;
  readonly phoneLabel: string;
}

export interface SiteContent {
  readonly founders: readonly Founder[];
}

/** Production origin; SITE_URL overrides it (previews, local checks). */
export const siteUrl = process.env.SITE_URL || 'https://landing-codice.vercel.app';

export function whatsappUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

const founders: readonly Founder[] = [
  {
    id: 'fernando',
    name: 'Fernando Riad',
    githubHref: 'https://github.com/SHURIKA6',
    whatsappNumber: '5566999356646',
    phoneLabel: '+55 (66) 99935-6646',
  },
  {
    id: 'eduardo',
    name: 'Eduardo Gobatto',
    githubHref: 'https://github.com/Edu4rdo-Gobatto',
    whatsappNumber: '556684184488',
    phoneLabel: '+55 (66) 8418-4488',
  },
  {
    id: 'victor',
    name: 'Victor Rafael',
    githubHref: 'https://github.com/vict0r-rafael',
    whatsappNumber: '556699598519',
    phoneLabel: '+55 (66) 9959-8519',
  },
  {
    id: 'jose-vitor',
    name: 'Jose Vitor',
    githubHref: 'https://github.com/JoseVitor-net',
    whatsappNumber: '556681063600',
    phoneLabel: '+55 (66) 8106-3600',
  },
];

export const siteContent = { founders } as const satisfies SiteContent;
