import type { Metadata } from 'next';
import { subpageMetadata } from '../../data/metadata';
import { Subpage } from '../../components/Subpage';
import { TeamContacts } from '../../components/TeamList';

export const metadata: Metadata = subpageMetadata({
  title: 'Contato | Codice',
  description: 'Fale com a Codice, programadores em Sinop, pelo WhatsApp. Contatos diretos de Fernando, Eduardo, Victor e Jose Vitor para sites, sistemas e conserto de PCs.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <Subpage
      title="Contato"
      breadcrumb={{ name: 'Contato', path: '/contact' }}
      lead={<>Somos Fernando, Eduardo, Victor e Jose&nbsp;Vitor, da Codice, em Sinop,
        atendendo todo o Mato Grosso. Conte o que o seu negócio precisa e combinamos escopo, prazo e valores na proposta.</>}
    >
      <TeamContacts />
      <p className="border-t border-t-line pt-6 text-quiet">Sinop, Mato Grosso, Brasil. Quer saber antes quem somos? <a className="text-link" href="/about">Conheça a Codice</a>.</p>
    </Subpage>
  );
}
