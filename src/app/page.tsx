import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { landing } from '../data/landing';
import { teamMembers } from '../data/team';
import { faq } from '../data/faq';
import { Header } from '../components/experience/Header';
import { Hero } from '../components/experience/Hero';
import { Opening } from '../components/experience/Opening';
import { ServicePanels } from '../components/experience/ServicePanels';
import { Arrow } from '../components/experience/Arrow';
import { MotionChapter } from '../components/experience/MotionChapter';
import { FooterWord } from '../components/experience/FooterWord';
import { WhatsAppFloat } from '../components/experience/WhatsAppFloat';
import { Reveal } from '../components/experience/Reveal';
import { revealItem } from '../components/experience/revealItem';

/** The home canonical lives here, not in the layout, so the 404 page does not claim the home address. */
export const metadata: Metadata = { alternates: { canonical: '/' } };

/** Each line of a revealed title is one step of the cascade. */
const line = (index: number) => ({ style: { '--i': index } as CSSProperties });

export default function Home() {
  const siteUrl = process.env.SITE_URL || 'https://landing-codice.vercel.app';
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#codice`,
        name: 'Codice',
        url: siteUrl,
        description: landing.description,
        logo: `${siteUrl}/brand-people.svg`,
        sameAs: ['https://github.com/SHURIKA6', 'https://github.com/Edu4rdo-Gobatto', 'https://github.com/vict0r-rafael', 'https://github.com/JoseVitor-net'],
        founder: landing.founders.map(person => ({ '@type': 'Person', name: person.name, sameAs: person.githubHref })),
        member: teamMembers.map(person => ({ '@type': 'Person', name: person.name })),
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+55-66-99935-6646',
          contactType: 'customer service',
          availableLanguage: ['Portuguese'],
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Sinop',
          addressRegion: 'Mato Grosso',
          addressCountry: 'BR',
        },
      },
      {
        '@type': 'WebSite',
        url: siteUrl,
        name: 'Codice',
        alternateName: 'Codice Web Design',
        description: landing.description,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${siteUrl}/#codice` },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}/#servico-profissional`,
        name: 'Codice',
        alternateName: 'Codice Web Design',
        url: siteUrl,
        description: landing.description,
        slogan: 'Programadores em Mato Grosso: sites, sistemas e suporte.',
        logo: `${siteUrl}/brand-people.svg`,
        image: `${siteUrl}/media/codice-share-v1.png`,
        priceRange: '$$',
        telephone: '+55-66-99935-6646',
        sameAs: ['https://github.com/SHURIKA6', 'https://github.com/Edu4rdo-Gobatto', 'https://github.com/vict0r-rafael', 'https://github.com/JoseVitor-net'],
        parentOrganization: { '@id': `${siteUrl}/#codice` },
        founder: landing.founders.map(person => ({ '@type': 'Person', name: person.name, sameAs: person.githubHref })),
        member: teamMembers.map(person => ({ '@type': 'Person', name: person.name })),
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+55-66-99935-6646',
          contactType: 'customer service',
          availableLanguage: ['Portuguese'],
          areaServed: 'BR-MT',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Sinop',
          addressRegion: 'Mato Grosso',
          addressCountry: 'BR',
        },
        areaServed: {
          '@type': 'State',
          name: 'Mato Grosso',
          containedInPlace: { '@type': 'Country', name: 'Brasil' },
        },
        knowsAbout: ['Programação', 'Desenvolvimento de sites', 'Desenvolvimento de sistemas', 'Web design', 'Manutenção de computadores', 'Manutenção de notebooks', 'Manutenção de redes', 'Consultoria em tecnologia'],
      },
    ],
  };
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Da primeira conversa ao site no ar',
    description: 'Como a Codice combina escopo, cria e publica o site.',
    step: landing.process.map(step => ({ '@type': 'HowToStep', name: step.title, text: step.text })),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howTo).replace(/</g, '\\u003c') }} />
    <Header />
    <main id="conteudo" tabIndex={-1}>
      <Opening />
      <MotionChapter className="proposal-section min-h-[100svh] flex flex-col justify-center pt-[calc(var(--header)+clamp(24px,4svh,56px))] pb-[clamp(48px,6svh,88px)] max-md:min-h-0 max-md:py-12" id="proposta" labelledBy="proposta-title"><div className="section-shell lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-[clamp(48px,6vw,112px)] lg:items-center">
        <Reveal from="left" className="proposal-copy max-w-[560px]">
          <p className="eyebrow text-quiet mb-4" {...revealItem(0)}>{landing.proposal.eyebrow}</p>
          <h2 id="proposta-title" data-reveal-title="" className="font-heading font-medium text-[length:clamp(38px,4.4vw,64px)] leading-[1.02] tracking-[-.045em] text-ink max-md:text-[length:clamp(34px,9.6vw,48px)]">
            {landing.proposal.headline.map((part, index) => <span key={part} className="reveal-line" {...line(index)}>{index === landing.proposal.headline.length - 1 ? <>{part} <em>{landing.proposal.headlineAccent}</em></> : part}</span>)}
          </h2>
          <p {...revealItem(3)} className="mt-6 max-w-[46ch] text-[17px] leading-[1.6] text-quiet text-pretty max-md:mt-5 max-md:text-[16px]">{landing.proposal.lede}</p>
          <p {...revealItem(4)} className="mt-8 font-heading font-medium text-[length:clamp(22px,2.1vw,28px)] leading-[1.2] tracking-[-.03em] text-ink max-md:mt-6 max-md:text-[21px]">{landing.proposal.callout}</p>
          <ul className="mt-6 m-0 p-0 [list-style:none] border-t-2 border-t-ink">
            {landing.proposal.topics.map((topic, index) => <li key={topic.title} {...revealItem(index + 5)} className="border-b border-b-line py-5 max-md:py-4">
              <h3 className="font-heading font-semibold text-[16px] leading-[1.3] tracking-[-.02em] text-ink">{topic.title}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-quiet max-w-[48ch]">{topic.text}</p>
            </li>)}
          </ul>
          <div {...revealItem(8)} className="mt-7">
            <a className="text-link text-ink" href={landing.proposal.link.href}>{landing.proposal.link.label}<Arrow /></a>
          </div>
        </Reveal>
        <Reveal from="right" className="proposal-aside mt-12 lg:mt-0 lg:justify-self-end lg:w-full lg:max-w-[380px]">
          <dl className="m-0 border-t border-t-line">
            {landing.proposal.aside.map((item, index) => <div key={item.label} {...revealItem(index)} className="border-b border-b-line py-6 max-md:py-4">
              <dt className="eyebrow text-blue">{item.label}</dt>
              <dd className="m-0 mt-2 font-heading font-medium text-[length:clamp(20px,1.8vw,24px)] leading-[1.25] tracking-[-.03em] text-ink">{item.value}</dd>
            </div>)}
          </dl>
        </Reveal>
      </div></MotionChapter>
      <MotionChapter className="services-section" id="servico" labelledBy="servico-title"><div className="section-shell">
        {/* Owner, 28/11/2026 (design review): no small labels above the chapter headings ("O que a gente faz", "Sob
            medida", "Site profissional", "Como acontece", "Perguntas frequentes", "Pessoas. Ideias. Trabalho."). The
            opening keeps its eyebrow, which carries the positioning decided on 05/11/2026. */}
        <ServicePanels heading={<Reveal from="left" className="section-heading"><h2 id="servico-title" data-reveal-title=""><span className="reveal-line" {...line(0)}>Quatro soluções</span>{' '}<span className="reveal-line" {...line(1)}>para o seu <em>negócio.</em></span></h2><p {...revealItem(2)}>Tudo combinado por escrito antes de começar.</p></Reveal>} />
      </div></MotionChapter>
      <MotionChapter className="work-section why-section min-h-[100svh] flex flex-col justify-center" id="trabalho" labelledBy="work-title"><div className="section-shell lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-[clamp(48px,6vw,112px)] lg:items-center">
        <Reveal from="left" className="section-heading"><h2 id="work-title" data-reveal-title=""><span className="reveal-line" {...line(0)}>Por que ter um site</span>{' '}<span className="reveal-line" {...line(1)}>ou sistema <em>sob medida?</em></span></h2><p {...revealItem(2)}>Ferramenta pronta resolve o comum. O seu negócio tem o jeito dele.</p></Reveal>
        <Reveal as="ol" from="right" className="why-list m-0 p-0 grid [list-style:none] gap-[clamp(16px,3.6svh,44px)] max-md:gap-[clamp(10px,2.2svh,24px)]">{landing.whyCustom.map((item, index) => <li key={item.title} {...revealItem(index)} className="text-[length:clamp(18px,1.5vw,22px)] leading-[1.45] text-quiet [text-wrap:pretty] max-md:text-[length:clamp(16px,min(4.8vw,2.35svh),21px)] max-md:leading-[1.38]"><h3 className="inline font-heading font-semibold text-[1em] leading-[1.34] tracking-[-.025em] text-ink">{item.title}</h3><p className="inline ml-[.3em]">{item.text}</p></li>)}</Reveal>
      </div></MotionChapter>


      <MotionChapter className="package-section" id="pacote" labelledBy="process-title"><div className="section-shell">


        <div className="process flex flex-col justify-center min-h-[100svh] mt-0 [border-top:0] pt-[calc(var(--header)+24px)] pb-8 max-md:pt-[calc(var(--header)+16px)] max-md:pb-[68px] max-md:[@media(max-height:720px)]:pt-[calc(var(--header)+10px)] max-md:[@media(max-height:720px)]:pb-[60px]"><Reveal from="left"><h2 id="process-title" data-reveal-title="" className="mt-0 font-medium text-[length:clamp(36px,4vw,58px)] lg:text-[length:clamp(34px,3.2vw,52px)] max-md:text-[length:clamp(30px,min(9vw,4.6svh),44px)] max-md:[@media(max-height:720px)]:text-[26px]"><span className="reveal-line" {...line(0)}>Da primeira conversa</span>{' '}<span className="reveal-line" {...line(1)}>ao site no ar.</span></h2></Reveal><Reveal as="ol" from="left" className="grid grid-cols-[repeat(4,1fr)] gap-8 m-0 mt-12 p-0 [list-style:none] md:max-lg:grid-cols-[1fr_1fr] md:max-lg:gap-9 lg:mt-[clamp(32px,6svh,64px)] max-md:grid-cols-[1fr] max-md:gap-[clamp(14px,2.6svh,28px)] max-md:mt-[clamp(18px,3svh,32px)] max-md:[@media(max-height:720px)]:gap-2 max-md:[@media(max-height:720px)]:mt-3.5">{landing.process.map((step, index) => <li key={step.title} {...revealItem(index)} className="border-t border-t-line pt-4.5 max-md:grid max-md:grid-cols-[26px_1fr] max-md:gap-x-4 max-md:gap-y-2 max-md:[@media(max-height:720px)]:grid-cols-[22px_1fr] max-md:[@media(max-height:720px)]:gap-x-2 max-md:[@media(max-height:720px)]:gap-y-[3px]"><span className="process-number block text-[11px] tracking-[.08em] text-blue mb-7 max-md:m-0 max-md:mt-[3px] max-md:text-[13px] max-md:[grid-row:1/3] lg:font-heading lg:font-medium lg:text-[length:clamp(26px,2.4vw,36px)] lg:leading-none lg:tracking-[-.02em] lg:mb-4" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3 className="text-[21px] font-medium leading-[1.15] tracking-[-.035em] mb-3.5 lg:text-[20px] max-md:text-[22px] max-md:m-0 max-md:[@media(max-height:720px)]:text-[17px]">{step.title}</h3><p className="text-[14px] text-quiet lg:text-[15px] max-md:[grid-column:2] max-md:[@media(max-height:720px)]:text-[12.5px] max-md:[@media(max-height:720px)]:leading-[1.4]">{step.text}</p></li>)}</Reveal>


        </div>
      </div></MotionChapter>
      <MotionChapter className="faq-section min-h-[100svh] pt-[calc(var(--header)+clamp(16px,5svh,80px))] pb-[clamp(24px,4svh,64px)] max-md:pt-[calc(var(--header)+clamp(12px,2.8svh,36px))] max-md:pb-[68px] lg:pt-[calc(var(--header)+max(24px,(100svh-var(--header)-434px)/2))] lg:pb-6" id="faq" labelledBy="faq-title"><div className="section-shell lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-[clamp(48px,6vw,96px)] lg:[align-items:start]">
        <Reveal from="left" className="section-heading"><h2 id="faq-title" data-reveal-title=""><span className="reveal-line" {...line(0)}>Dúvidas</span>{' '}<span className="reveal-line" {...line(1)}>respondidas <em>direto.</em></span></h2><p {...revealItem(2)}>Respostas curtas sobre escopo, valores, prazo, atendimento em MT e conserto.</p></Reveal>
        <Reveal from="right" className="faq-list border-t border-t-line">
          {faq.map((item, index) => <details key={item.question} {...revealItem(index)} className="faq-item border-b border-b-line" name="faq"><summary className="flex items-center justify-between gap-6 px-0 py-3 min-h-[clamp(60px,7.4svh,72px)] font-heading font-medium text-[20px] leading-[1.25] tracking-[-.03em] [list-style:none] hover:text-blue max-md:gap-4 max-md:py-2 max-md:min-h-[clamp(52px,8.4svh,80px)] max-md:text-[length:clamp(16px,2.35svh,20px)]">{item.question}<Arrow direction="down" /><span className="sr-only"> (expandir resposta)</span></summary><p className="p-0 pb-6 text-[16px] leading-[1.65] text-ink max-w-[72ch] max-md:text-[15px]">{item.answer}</p></details>)}
        </Reveal>
      </div></MotionChapter>
      <Hero />
      <MotionChapter className="contact-section text-white overflow-visible min-h-[100svh] flex flex-col pt-[calc(var(--header)+clamp(16px,3svh,64px))] lg:[@media(max-height:820px)]:pt-[calc(var(--header)+16px)] max-md:pt-[calc(var(--header)+clamp(18px,3.6svh,40px))] max-md:[@media(max-height:720px)]:pt-[calc(var(--header)+14px)]" id="contato" labelledBy="contact-title"><div className="section-shell flex-1 flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[1fr_auto_auto] lg:gap-x-16">
        <Reveal from="left" className="contact-heading max-md:mb-5 max-md:[@media(max-height:720px)]:mb-3 lg:[grid-area:1/1] lg:self-center"><h2 id="contact-title" data-reveal-title="" className="relative mt-0 max-w-[1100px] font-medium text-[90px] lg:text-[length:clamp(44px,min(4.8vw,8.4svh),72px)] max-md:text-[length:clamp(52px,min(18.4vw,10.2svh),92px)] max-md:leading-[.98] max-md:[@media(max-height:720px)]:text-[48px]"><span className="reveal-line" {...line(0)}>Vamos fazer</span>{' '}<span className="reveal-line" {...line(1)}><em>acontecer?</em></span></h2><p {...revealItem(2)} className="text-[17px] text-blue-pale mt-8 max-w-[58ch] lg:mt-[clamp(14px,2.4svh,32px)] max-md:text-[length:clamp(16px,2.5svh,23px)] max-md:leading-[1.5] max-md:mt-[clamp(16px,2.8svh,32px)] max-md:[@media(max-height:720px)]:text-[14px] max-md:[@media(max-height:720px)]:leading-[1.45] max-md:[@media(max-height:720px)]:mt-3">Somos Fernando, Eduardo, Victor e Jose Vitor, da Codice, em Sinop.<br />Conte o que o seu negócio precisa.</p></Reveal>
        {/* The wrapper enters and keeps the place in the layout; the button keeps its own hover transitions. On
            desktop the right-hand block waits two steps (globals.css), so the heading arrives before the button. */}
        <Reveal from="right" className="self-start mt-[clamp(20px,4svh,48px)] lg:m-0 lg:self-center lg:[grid-area:1/2] max-md:self-stretch max-md:mt-auto"><div className="flex" {...revealItem(1)}><a className="button button-primary contact-cta bg-paper hover:bg-blue-hover text-ink max-md:w-full max-md:gap-3 max-md:min-h-[clamp(54px,7.6svh,68px)] max-md:text-[16px]" href={landing.contactHref} target="_blank" rel="noopener noreferrer">Vamos conversar no WhatsApp<Arrow direction="external" /><span className="sr-only"> (abre em outra aba)</span></a></div></Reveal>
        <FooterWord />
        <footer className="colophon flex items-center justify-between gap-8 pr-14 min-[1360px]:pr-0 py-[clamp(8px,1.6svh,28px)] mt-[clamp(12px,2svh,42px)] border-t border-t-[#a4b2ff] text-[11px] lg:[grid-area:3/1/4/-1] lg:[@media(max-height:820px)]:mt-2 lg:[@media(max-height:820px)]:py-1.5 max-md:grid-cols-[1fr_1fr] max-md:flex-wrap max-md:gap-x-1.5 max-md:gap-y-0 max-md:mt-[clamp(10px,1.8svh,20px)] max-md:pt-0.5 max-md:pb-[max(14px,env(safe-area-inset-bottom))] max-md:pl-0 max-md:pr-0 max-md:text-[12px]"><a className="inline-flex items-center gap-4.5 min-h-11 max-md:[grid-column:1/-1]" href="#inicio">De volta ao início <Arrow direction="up" /></a><a className="inline-flex items-center gap-4.5 min-h-11 max-md:[grid-column:1/-1]" href="#faq">Perguntas frequentes <Arrow /></a><a className="inline-flex items-center gap-4.5 min-h-11 max-md:[grid-column:1/-1]" href="/docs">Documentação e API <Arrow /></a><p className="max-md:[flex:0_0_calc(100%-64px)] max-md:text-[12px] max-md:leading-[1.6] max-md:text-left"><span className="max-md:whitespace-nowrap">Sinop, Mato Grosso</span> <span className="max-md:whitespace-nowrap">— atendemos todo o MT</span></p><small className="text-[11px] max-md:[flex:0_0_calc(100%-64px)] max-md:text-[12px] max-md:leading-[1.6] max-md:text-left">© {new Date().getFullYear()} Codice</small></footer>
      </div></MotionChapter>
    </main>
    <WhatsAppFloat />
  </>;
}
