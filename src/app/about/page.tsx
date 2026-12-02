import type { Metadata } from 'next';
import { subpageMetadata } from '../../data/metadata';
import { Subpage, prose } from '../../components/Subpage';
import { TeamPortraits } from '../../components/TeamList';

export const metadata: Metadata = subpageMetadata({
  title: 'Sobre a Codice: programadores e web design em Mato Grosso',
  description: 'Sobre a Codice, estúdio de programação e web design em Sinop, MT, atendendo todo o Mato Grosso: quem faz parte do time, o pacote de entrada e o que tem orçamento separado.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <Subpage
      title={<>Sobre a <em>Codice</em></>}
      breadcrumb={{ name: 'Sobre', path: '/about' }}
      lead={<>A Codice é um estúdio de programação e web design sediado em Sinop, Mato Grosso, atendendo todo o estado. Fazemos sites e sistemas
        sob medida com nossos programadores, consultoria e manutenção de PCs, notebooks e redes para negócios que precisam apresentar seus
        serviços, organizar o trabalho e facilitar o contato com clientes. O time é formado por Fernando Riad,
        Eduardo Gobatto, Victor Rafael e Jose&nbsp;Vitor.</>}
    >
      <TeamPortraits />
      <div className="mt-16 grid gap-4 border-t border-t-line pt-10 md:grid-cols-2 md:gap-16 lg:mt-20">
        <p className={prose}>
          Trabalhamos com escopo combinado na proposta, prazo definido e entrega publicada nas contas de domínio e
          hospedagem do cliente. Cada projeto é tratado de forma individual, com textos organizados e apresentação
          personalizada, sem depender de templates genéricos.
        </p>
        <p className={prose}>
          O pacote de entrada é um site profissional de uma página, com até seis seções. Software personalizado,
          consultoria e assistência técnica para computadores e equipamentos de rede têm orçamento separado.
        </p>
      </div>
      <p className={`mt-10 ${prose}`}>Conte o que o seu negócio precisa: <a className="text-link" href="/contact">veja como falar com a gente</a>.</p>
    </Subpage>
  );
}
