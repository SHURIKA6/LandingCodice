import { siteContent, whatsappUrl } from './site';

/** Neutral first message for every general WhatsApp entry point: header, opening, #contato and /contact. */
const contactMessage = 'Olá! Vim pelo site da Codice e quero conversar sobre um projeto.';

export const landing = {
  title: 'Codice Web Design — Programadores em Mato Grosso: sites, sistemas e suporte',
  description: 'Codice é um estúdio de programação e web design em Sinop, MT, atendendo todo o Mato Grosso: sites e sistemas sob medida com nossos devs e programadores, consultoria e manutenção de PCs, notebooks e redes.',
  founders: siteContent.founders,
  project: siteContent.projects.find(project => project.id === 'corretor')!,
  contactMessage,
  whyCustom: [
    { title: 'Feito do seu jeito de trabalhar.', text: 'O site e o sistema seguem o seu processo. Você não precisa se adaptar a uma ferramenta pronta.' },
    { title: 'Só o que você usa.', text: 'Sem pagar mensalidade de plataforma por recursos que ficam parados.' },
    { title: 'Conversa direta com quem constrói.', text: 'Você fala com a pessoa que escreve o código, sem intermediário.' },
    { title: 'Cresce junto com o negócio.', text: 'O site de hoje pode ganhar um sistema amanhã, sobre a mesma base.' },
  ],
  proposal: {
    eyebrow: 'O que fazemos',
    headline: ['Tecnologia', 'organizada para o', 'seu negócio'],
    headlineAccent: 'crescer.',
    lede: 'Tiramos a operação do improviso, colocamos sua empresa com presença profissional na internet e construímos sistemas que acompanham a rotina real do seu time — não o contrário.',
    callout: 'Processo solto e site genérico travam o crescimento.',
    topics: [
      {
        title: 'Presença digital que gera confiança',
        text: 'Sites rápidos, claros e sob medida para apresentar seus serviços e facilitar o contato.',
      },
      {
        title: 'Sistemas feitos para a sua rotina',
        text: 'Ferramentas pensadas para organizar atendimentos, catálogos e operação sem cliques sobrando.',
      },
      {
        title: 'Consultoria e estrutura funcionando',
        text: 'Apoio técnico direto para decisões de tecnologia e manutenção de computadores e redes.',
      },
    ],
    link: { label: 'Conhecer nossas soluções', href: '#servico' },
    aside: [
      { label: 'Atuação', value: 'Sinop e todo o Mato Grosso' },
      { label: 'Atendimento', value: 'Direto com quem desenvolve' },
      { label: 'Escopo', value: 'Combinado por escrito antes de começar' },
    ],
  },
  /** The general conversation starts with Fernando; the package button keeps `siteOffer.href`. */
  contactHref: whatsappUrl(siteContent.founders[0].whatsappNumber, contactMessage),
  /** One list, in page order, feeds the header links and the mobile menu. */
  navigation: [
    { href: '#servico', label: 'Soluções' },
    { href: '#trabalho', label: 'Por que sob medida' },
    { href: '#pacote', label: 'Começar' },
    { href: '#a-gente', label: 'A gente' },
  ],
  /** The mobile menu also reaches the closing chapter. */
  menuContact: { href: '#contato', label: 'Contato' },
  menuNote: 'Sistemas e sites sob medida em Sinop, MT.',
  process: [
    { title: 'Conversa e escopo', text: 'Entendemos seu negócio e registramos a proposta, o prazo e o que será entregue.' },
    { title: 'Entrada e materiais', text: 'Com o acordo feito e a entrada paga, você envia as informações e fotos reais do negócio.' },
    { title: 'Criação e revisão', text: 'Organizamos os textos e montamos o site. Você reúne seus ajustes em uma rodada de alterações.' },
    { title: 'Aprovação e publicação', text: 'Você aprova, paga o saldo e publicamos o site nas suas contas de domínio e hospedagem.' },
  ],
} as const;
