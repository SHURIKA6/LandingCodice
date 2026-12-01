import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { subpageMetadata } from '../../data/metadata';
import { Subpage, prose } from '../../components/Subpage';
import { BuildIntro, ReplayIntro } from '../../components/BuildIntro';
import { TeamCredits } from '../../components/TeamList';
import { deployLogEnd } from '../../components/deployLog';

export const metadata: Metadata = subpageMetadata({
  title: 'Quem construiu este site | Codice',
  description: 'Os desenvolvedores do site da Codice e as ferramentas usadas para construí-lo.',
  path: '/devs',
  index: false,
});

/**
 * Credits of the site, the team's tradition: each of their sites has its own /devs. The full-screen intro
 * (BuildIntro) runs the build and the deploy; when it rises, the credits enter as if the page had just gone live.
 */
export default function DevsPage() {
  return <>
    {/* Without script the intro could not be skipped: the page shows at once. */}
    <noscript><style>{'.devs-intro{display:none!important}.devs-credits :is(h2,li){animation:none!important}'}</style></noscript>
    {/* Outside the page frame: the opening's entrance transform would trap a fixed layer inside it. */}
    <BuildIntro />
    <Subpage
      title={<>Quem <em>construiu</em> este site</>}
      lead={<>
        <p>Este site foi feito e publicado pelas pessoas abaixo.</p>
        <ReplayIntro />
      </>}
    >
      <div className="devs-credits" style={{ '--intro-end': `${deployLogEnd}ms` } as CSSProperties}>
        <h2 id="creditos" tabIndex={-1} className="mb-8 text-[length:clamp(28px,3vw,40px)] font-medium">Créditos</h2>
        <TeamCredits ids={['fernando', 'eduardo']} />
      </div>
      <div className="mt-14 grid gap-4 border-t border-t-line pt-10 md:grid-cols-2 md:gap-16">
        <p className={prose}>
          Feito com Next.js, React, TypeScript, Tailwind CSS, Lenis, Framer Motion e Three.js, publicado na Vercel.
        </p>
        <p className={prose}>
          A API pública e os recursos para agentes estão na <a className="underline decoration-line underline-offset-[5px] hover:decoration-current" href="/developers">página para desenvolvedores</a>.
        </p>
      </div>
    </Subpage>
  </>;
}
