import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { homeDescription, homeTitle, sharingImage } from '../data/metadata';
import { SmoothExperience } from '../components/experience/SmoothExperience';
import './globals.css';
import { siteUrl } from '../data/site';
import { sourceComment } from '../data/sourceArt';

const displayFont = localFont({ src: '../../public/fonts/study/bricolage-grotesque-latin.woff2', variable: '--font-display', weight: '200 800', display: 'swap' });
const bodyFont = localFont({ src: '../../public/fonts/source-sans-3-latin-wght-normal.woff2', variable: '--font-body', weight: '200 900', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: homeTitle, template: '%s | Codice' },
  description: homeDescription,
  authors: [{ name: 'Codice' }],
  creator: 'Codice',
  publisher: 'Codice',
  formatDetection: { telephone: true },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
  },
  keywords: ['Codice', 'Codice web design', 'programadores', 'programador', 'devs', 'desenvolvedores', 'programação', 'desenvolvimento de sites', 'desenvolvimento de sistemas', 'estúdio de web design', 'sites profissionais', 'site de uma página', 'sites e sistemas sob medida', 'software personalizado', 'consultoria em tecnologia', 'assistência técnica', 'manutenção de computadores', 'manutenção de notebooks', 'conserto de computadores', 'conserto de notebooks', 'manutenção de redes', 'assistência de redes', 'Sinop', 'Mato Grosso', 'programadores em Mato Grosso', 'criação de sites Mato Grosso'],
  icons: { icon: '/brand-people.svg' },
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Codice', title: homeTitle, description: homeDescription, url: siteUrl, images: [sharingImage] },
  twitter: { card: 'summary_large_image', title: homeTitle, description: homeDescription, images: [sharingImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className={`${displayFont.variable} ${bodyFont.variable}`}><head>
    <meta name="theme-color" content="#f7f9fc" />
  </head><body><div hidden dangerouslySetInnerHTML={{ __html: `<!--${sourceComment}-->` }} /><a className="skip-link fixed z-[100] left-5 top-3 px-5.5 py-3 bg-ink text-white [transform:translateY(-200%)] focus:[transform:none]" href="#conteudo">Ir para o conteúdo</a><SmoothExperience>{children}</SmoothExperience><SpeedInsights /></body></html>;
}
