import type { Metadata } from 'next';
import { landing } from '../data/landing';
import { homeDescription } from '../data/metadata';
import { teamMembers } from '../data/team';
import { faq } from '../data/faq';
import { Header } from '../components/experience/Header';
import { TeamFan } from '../components/experience/TeamFan';
import { Opening } from '../components/experience/Opening';
import { ServicePanels } from '../components/experience/ServicePanels';
import { Arrow } from '../components/experience/Arrow';
import { MotionChapter } from '../components/experience/MotionChapter';
import { WhatsAppFloat } from '../components/experience/WhatsAppFloat';
import { Reveal } from '../components/experience/Reveal';
import { ClosingFoot } from '../components/experience/ClosingFoot';
import { HashArrival } from '../components/experience/HashArrival';
import { revealItem, step } from '../components/experience/revealItem';
import { siteUrl } from '../data/site';

/** The home canonical lives here, not in the layout, so the 404 page does not claim the home address. */
export const metadata: Metadata = { alternates: { canonical: '/' } };

/** Each line of a revealed title is one step of the cascade. */
const line = (index: number) => ({ style: step(index) });

export default function Home() {
    // One node per person; the organization and the service point to it by @id.
  const people = teamMembers.map(member => ({
    '@type': 'Person',
    '@id': `${siteUrl}/about#${member.id}`,
    name: member.name,
    jobTitle: member.signature,
    image: `${siteUrl}${member.portrait.src}`,
    sameAs: landing.founders.find(founder => founder.id === member.id)?.githubHref,
    worksFor: { '@id': `${siteUrl}/#codice` },
  }));
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#codice`,
        name: 'Codice',
        url: siteUrl,
        description: homeDescription,
        logo: `${siteUrl}/brand-people.svg`,
        sameAs: ['https://github.com/SHURIKA6', 'https://github.com/Edu4rdo-Gobatto', 'https://github.com/vict0r-rafael', 'https://github.com/JoseVitor-net'],
        founder: people.map(person => ({ '@id': person['@id'] })),
        member: people.map(person => ({ '@id': person['@id'] })),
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
      ...people,
      {
        '@type': 'WebSite',
        url: siteUrl,
        name: 'Codice',
        alternateName: 'Codice Web Design',
        description: homeDescription,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${siteUrl}/#codice` },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}/#servico-profissional`,
        name: 'Codice',
        alternateName: 'Codice Web Design',
        url: siteUrl,
        description: homeDescription,
        slogan: 'Programadores em Mato Grosso: sites, sistemas e suporte.',
        logo: `${siteUrl}/brand-people.svg`,
        image: `${siteUrl}/media/codice-share-v1.png`,
        telephone: '+55-66-99935-6646',
        sameAs: ['https://github.com/SHURIKA6', 'https://github.com/Edu4rdo-Gobatto', 'https://github.com/vict0r-rafael', 'https://github.com/JoseVitor-net'],
        parentOrganization: { '@id': `${siteUrl}/#codice` },
        founder: people.map(person => ({ '@id': person['@id'] })),
        member: people.map(person => ({ '@id': person['@id'] })),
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
      <MotionChapter className="proposal-section min-h-[100svh] flex flex-col justify-center pt-[calc(var(--header)+clamp(24px,4svh,56px))] pb-[clamp(48px,6svh,88px)] max-md:min-h-0 max-md:pt-12 max-md:pb-16" id="proposta" labelledBy="proposta-title"><div className="section-shell">
        <Reveal from="left" className="proposal-heading w-full">
          <h2 id="proposta-title" data-reveal-title="" className="w-full font-heading font-medium text-[length:clamp(3rem,5.6vw,5.25rem)] leading-[1.02] tracking-[-.045em] text-ink [text-wrap:balance] max-md:text-[length:clamp(2.125rem,9.2vw,3rem)] max-md:leading-[1.06]">
            <span className="reveal-line" {...line(0)}>{landing.proposal.headline} <em>{landing.proposal.headlineAccent}</em></span>
          </h2>
          <p {...revealItem(1)} className="mt-5 max-w-[62ch] text-[1.125rem] leading-[1.55] text-quiet max-md:mt-4 max-md:text-[1rem] max-md:leading-[1.5]">{landing.proposal.lede}</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-x-[clamp(48px,6vw,112px)] lg:items-start">
          <Reveal as="ol" from="left" className="m-0 p-0 [list-style:none] border-t-2 border-t-ink">
            {landing.proposal.topics.map((topic, index) => <li key={topic.title} {...revealItem(index)} className="border-b border-b-line py-5 max-md:py-4">
              <h3 className="font-heading font-semibold text-[1.0625rem] leading-[1.3] tracking-[-.02em] text-ink">{topic.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-quiet">{topic.text}</p>
            </li>)}
          </Reveal>
          <Reveal from="right" className="proposal-aside w-full">
            <dl className="m-0 border-t-2 border-t-ink">
              {landing.proposal.aside.map((item, index) => <div key={item.label} {...revealItem(index)} className="border-b border-b-line py-5 max-md:py-4">
                <dt className="eyebrow text-blue">{item.label}</dt>
                <dd className="m-0 mt-1.5 font-heading font-medium text-[length:clamp(1.1875rem,1.7vw,1.375rem)] leading-[1.25] tracking-[-.03em] text-ink">{item.value}</dd>
              </div>)}
            </dl>
          </Reveal>
        </div>
      </div></MotionChapter>
      <MotionChapter className="services-section" id="servico" labelledBy="servico-title"><div className="section-shell">
        {/* Owner, 28/11/2026 (design review): no small labels above the chapter headings ("O que a gente faz", "Sob
            medida", "Site profissional", "Como acontece", "Perguntas frequentes", "Pessoas. Ideias. Trabalho."). The
            opening keeps its eyebrow, which carries the positioning decided on 05/11/2026. */}
        <ServicePanels heading={<Reveal from="left" className="section-heading"><h2 id="servico-title" data-reveal-title=""><span className="reveal-line" {...line(0)}>Quatro soluções</span>{' '}<span className="reveal-line" {...line(1)}>para o seu <em>negócio.</em></span></h2><p {...revealItem(2)}>Cada uma com uma pessoa da equipe à frente.</p></Reveal>} />
      </div></MotionChapter>
      <MotionChapter className="work-section why-section min-h-[100svh] flex flex-col justify-center" id="trabalho" labelledBy="work-title"><div className="section-shell lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-[clamp(48px,6vw,112px)] lg:items-center">
        <Reveal from="left" className="section-heading"><h2 id="work-title" data-reveal-title=""><span className="reveal-line" {...line(0)}>Por que ter um site</span>{' '}<span className="reveal-line" {...line(1)}>ou sistema <em>sob medida?</em></span></h2><p {...revealItem(2)}>Ferramenta pronta resolve o comum. O seu negócio tem o jeito dele.</p></Reveal>
        <Reveal as="ol" from="right" className="why-list m-0 p-0 grid [list-style:none] gap-[clamp(16px,3.6svh,44px)] max-md:gap-[clamp(10px,2.2svh,24px)]">{landing.whyCustom.map((item, index) => <li key={item.title} {...revealItem(index)} className="text-[length:clamp(1.125rem,1.5vw,1.375rem)] leading-[1.45] text-quiet [text-wrap:pretty] max-md:text-[length:clamp(1rem,min(4.8vw,2.35svh),1.3125rem)] max-md:leading-[1.38]"><h3 className="inline font-heading font-semibold text-[1em] leading-[1.34] tracking-[-.025em] text-ink">{item.title}</h3><p className="inline ml-[.3em]">{item.text}</p></li>)}</Reveal>
      </div></MotionChapter>


      <MotionChapter className="package-section" id="pacote" labelledBy="process-title"><div className="section-shell">


        <div className="process flex flex-col justify-center min-h-[100svh] mt-0 [border-top:0] pt-[calc(var(--header)+24px)] pb-8 max-md:pt-[calc(var(--header)+16px)] max-md:pb-[68px] max-md:[@media(max-height:720px)]:pt-[calc(var(--header)+10px)] max-md:[@media(max-height:720px)]:pb-[60px]"><Reveal from="left"><h2 id="process-title" data-reveal-title="" className="mt-0 font-medium text-[length:clamp(2.25rem,4vw,3.625rem)] lg:text-[length:clamp(2.125rem,3.2vw,3.25rem)] max-md:text-[length:clamp(1.875rem,min(9vw,4.6svh),2.75rem)] max-md:[@media(max-height:720px)]:text-[1.625rem]"><span className="reveal-line" {...line(0)}>Da primeira conversa</span>{' '}<span className="reveal-line" {...line(1)}>ao site no ar.</span></h2></Reveal><Reveal as="ol" from="left" className="grid grid-cols-[repeat(4,1fr)] gap-8 m-0 mt-12 p-0 [list-style:none] md:max-lg:grid-cols-[1fr_1fr] md:max-lg:gap-9 lg:mt-[clamp(32px,6svh,64px)] max-md:grid-cols-[1fr] max-md:gap-[clamp(14px,2.6svh,28px)] max-md:mt-[clamp(18px,3svh,32px)] max-md:[@media(max-height:720px)]:gap-2 max-md:[@media(max-height:720px)]:mt-3.5">{landing.process.map((step, index) => <li key={step.title} {...revealItem(index)} className="border-t border-t-line pt-4.5 max-md:grid max-md:grid-cols-[26px_1fr] max-md:gap-x-4 max-md:gap-y-2 max-md:[@media(max-height:720px)]:grid-cols-[22px_1fr] max-md:[@media(max-height:720px)]:gap-x-2 max-md:[@media(max-height:720px)]:gap-y-[3px]"><span className="process-number block text-[0.75rem] tracking-[.08em] text-blue mb-7 max-md:m-0 max-md:mt-[3px] max-md:text-[0.8125rem] max-md:[grid-row:1/3] lg:font-heading lg:font-medium lg:text-[length:clamp(1.625rem,2.4vw,2.25rem)] lg:leading-none lg:tracking-[-.02em] lg:mb-4" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3 className="text-[1.3125rem] font-medium leading-[1.15] tracking-[-.035em] mb-3.5 lg:text-[1.25rem] max-md:text-[1.375rem] max-md:m-0 max-md:[@media(max-height:720px)]:text-[1.0625rem]">{step.title}</h3><p className="text-[0.875rem] text-quiet md:max-lg:text-[1rem] lg:text-[0.9375rem] max-md:[grid-column:2] max-md:[@media(max-height:720px)]:text-[0.7812rem] max-md:[@media(max-height:720px)]:leading-[1.4]">{step.text}</p></li>)}</Reveal>


        </div>
      </div></MotionChapter>
      <MotionChapter className="faq-section min-h-[100svh] pt-[calc(var(--header)+clamp(16px,5svh,80px))] pb-[clamp(24px,4svh,64px)] max-md:pt-[calc(var(--header)+clamp(12px,2.8svh,36px))] max-md:pb-[68px] lg:pt-[calc(var(--header)+max(24px,(100svh-var(--header)-434px)/2))] lg:pb-6" id="faq" labelledBy="faq-title"><div className="section-shell lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-[clamp(48px,6vw,96px)] lg:[align-items:start]">
        <Reveal from="left" className="section-heading"><h2 id="faq-title" data-reveal-title=""><span className="reveal-line" {...line(0)}>Dúvidas</span>{' '}<span className="reveal-line" {...line(1)}>respondidas <em>direto.</em></span></h2><p {...revealItem(2)}>Respostas curtas sobre escopo, valores, prazo, atendimento em MT e conserto.</p></Reveal>
        <Reveal from="right" className="faq-list border-t border-t-line">
          {faq.map((item, index) => <details key={item.question} {...revealItem(index)} className="faq-item border-b border-b-line" name="faq"><summary className="flex items-center justify-between gap-6 px-0 py-3 min-h-[clamp(60px,7.4svh,72px)] font-heading font-medium text-[1.25rem] leading-[1.25] tracking-[-.03em] [list-style:none] hover:text-blue max-md:gap-4 max-md:py-2 max-md:min-h-[clamp(52px,8.4svh,80px)] max-md:text-[length:clamp(1rem,2.35svh,1.25rem)]">{item.question}<Arrow direction="down" /></summary><p className="p-0 pb-6 text-[1rem] leading-[1.65] text-ink max-w-[72ch] max-md:text-[0.9375rem]">{item.answer}</p></details>)}
        </Reveal>
      </div></MotionChapter>
      <TeamFan />
      <MotionChapter className="contact-section text-white overflow-visible min-h-[100svh] flex flex-col pt-[calc(var(--header)+clamp(16px,3svh,64px))] lg:[@media(max-height:820px)]:pt-[calc(var(--header)+16px)] max-md:pt-[calc(var(--header)+clamp(18px,3.6svh,40px))] max-md:[@media(max-height:720px)]:pt-[calc(var(--header)+14px)]" id="contato" labelledBy="contact-title"><div className="section-shell flex-1 flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[1fr_auto_auto] lg:gap-x-16">
        <Reveal from="left" className="contact-heading max-md:mb-5 max-md:[@media(max-height:720px)]:mb-3 lg:[grid-area:1/1] lg:self-center"><h2 id="contact-title" data-reveal-title="" className="relative mt-0 max-w-[1100px] font-medium text-[5.625rem] lg:text-[length:clamp(2.75rem,min(4.8vw,8.4svh),4.5rem)] max-md:text-[length:clamp(3.25rem,min(18.4vw,10.2svh),5.75rem)] max-md:leading-[.98] max-md:[@media(max-height:720px)]:text-[3rem]"><span className="reveal-line" {...line(0)}>Qual é o seu</span>{' '}<span className="reveal-line" {...line(1)}><em>projeto?</em></span></h2><p {...revealItem(2)} className="text-[1.0625rem] text-blue-pale mt-8 max-w-[58ch] lg:mt-[clamp(14px,2.4svh,32px)] max-md:text-[length:clamp(1rem,2.5svh,1.4375rem)] max-md:leading-[1.5] max-md:mt-[clamp(16px,2.8svh,32px)] max-md:[@media(max-height:720px)]:text-[0.875rem] max-md:[@media(max-height:720px)]:leading-[1.45] max-md:[@media(max-height:720px)]:mt-3">Somos Fernando, Eduardo, Victor e Jose&nbsp;Vitor, da Codice, em Sinop.<br />Conte o que o seu negócio precisa.</p></Reveal>
        {/* The wrapper enters and keeps the place in the layout; the button keeps its own hover transitions. On
            desktop the right-hand block waits two steps (globals.css), so the heading arrives before the button. */}
        <Reveal from="right" className="self-start mt-[clamp(20px,4svh,48px)] lg:m-0 lg:self-center lg:[grid-area:1/2] max-md:self-stretch max-md:mt-auto"><div className="flex" {...revealItem(1)}><a className="button button-primary contact-cta bg-paper hover:bg-blue-hover text-ink max-md:w-full max-md:gap-3 max-md:min-h-[clamp(54px,7.6svh,68px)] max-md:text-[1rem]" href={landing.contactHref} target="_blank" rel="noopener noreferrer">Vamos conversar no WhatsApp<Arrow direction="external" /><span className="sr-only"> (abre em outra aba)</span></a></div></Reveal>
        <ClosingFoot />
      </div></MotionChapter>
    </main>
    <WhatsAppFloat />
    <HashArrival />
  </>;
}
