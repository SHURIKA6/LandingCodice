import type { Metadata } from 'next';

/** Home title and description: the title is complete (the layout's "| Codice" template does not apply to it). */
export const homeTitle = 'Codice | Programadores de sites e sistemas em Mato Grosso';
export const homeDescription = 'Estúdio de programação e web design em Sinop, MT: sites e sistemas sob medida, consultoria e conserto de PCs, notebooks e redes em todo o Mato Grosso.';

export const sharingImage = {
  url: '/media/codice-share-v1.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Codice: sites e sistemas sob medida, com escultura azul de dois Cs entrelaçados.',
};

/**
 * Metadata of a subpage. Its title is already complete, so it skips the layout's "— Codice" template;
 * the sharing card names the page and its address. Next merges metadata shallowly, so the image repeats here.
 */
export function subpageMetadata({ title, description, path, keywords, index = true }: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** False for pages kept out of search (the credits): `noindex`, links still followed. */
  index?: boolean;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    ...(keywords ? { keywords } : {}),
    ...(index ? {} : { robots: { index: false, follow: true } }),
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Codice', title, description, url: path, images: [sharingImage] },
    twitter: { card: 'summary_large_image', title, description, images: [sharingImage] },
  };
}
