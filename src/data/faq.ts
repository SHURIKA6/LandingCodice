/**
 * Single source of truth for the FAQ (30/11/2026).
 * Used by the home page (HTML + JSON-LD FAQPage) and by the agent surfaces
 * (agent-markdown.ts, public/llms*.txt). Edit answers here only.
 */
export const faq = [
  {
    question: 'Vocês são programadores? O que a Codice faz?',
    answer:
      'Sim. A Codice é um estúdio de programação e web design em Sinop, com devs e programadores que atendem todo o Mato Grosso: sites e sistemas sob medida, consultoria e manutenção de PCs, notebooks e redes. O pacote de entrada é um site de uma página com até seis seções; software personalizado, consultoria e assistência têm orçamento separado.',
  },
  {
    question: 'Vocês atendem onde?',
    answer:
      'Somos de Sinop, Mato Grosso, e atendemos todo o estado, com atendimento remoto pelo WhatsApp. O escopo, o prazo e os valores são combinados na proposta, antes de começar.',
  },
  {
    question: 'O que vai com o meu site?',
    answer:
      'Uma página com até seis seções, adaptada ao celular e ao computador, com textos organizados a partir de um briefing, fotos e informações reais do seu negócio, WhatsApp, localização e metadados básicos, uma rodada consolidada de alterações, além da configuração e publicação do site.',
  },
  {
    question: 'Quanto custa e qual é o prazo?',
    answer:
      'Escopo e valores são combinados na proposta, de acordo com o que o seu negócio precisa. Domínio e eventual hospedagem são pagos à parte, nas suas próprias contas. O prazo é combinado na proposta, conforme os materiais e a agenda.',
  },
  {
    question: 'Vocês consertam computador, notebook e rede?',
    answer:
      'Sim. Fazemos manutenção e conserto de PCs, notebooks e equipamentos de rede, com orçamento separado do site. Chame no WhatsApp, conte o defeito e combinamos o atendimento.',
  },
  {
    question: 'Como começo?',
    answer:
      'Chame no WhatsApp e conte o que o seu negócio precisa. A conversa é assim: escopo e proposta, entrada e materiais, criação e revisão, aprovação e publicação do site nas suas contas de domínio e hospedagem.',
  },
] as const;

export type FaqItem = (typeof faq)[number];
