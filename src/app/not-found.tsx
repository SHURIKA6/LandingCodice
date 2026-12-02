import type { Metadata } from 'next';
import { Subpage } from '../components/Subpage';
import { LinkRows } from '../components/LinkRows';
import { CurrentAddress, ReturnCountdown } from '../components/NotFoundExtras';
import { Terminal, lastAt } from '../components/Terminal';
import type { TerminalLine } from '../components/Terminal';
import { landing } from '../data/landing';
import { notFoundHeaders } from '../data/build';

export const metadata: Metadata = { title: 'Página não encontrada' };

/** The home's sections, as ways forward from an address that does not exist. */
const destinations = [...landing.navigation, landing.menuContact].map(link => ({ href: `/${link.href}`, name: link.label }));

/** What `curl -I` answers for this address in production: the visitor can run it and see the same. */
const response: readonly TerminalLine[] = [
  { at: 0, tone: 'command', text: <>$ curl -I <CurrentAddress /></> },
  { at: 500, tone: 'error', text: 'HTTP/2 404' },
  ...notFoundHeaders.map((header, index) => ({ at: 560 + index * 60, tone: 'quiet' as const, text: header })),
  { at: 1000, text: '' },
  { at: 1000, tone: 'command', text: '$ ' },
];

export default function NotFound() {
  return (
    <Subpage
      back={false}
      title={<>Esse endereço <em>não existe.</em></>}
      lead={<>
        <p>O endereço pode ter mudado ou ter um erro de digitação. As seções do site estão logo abaixo.</p>
        <div className="mt-6"><Terminal lines={response} /></div>
        <p className="mt-7"><a id="voltar" className="button button-primary focus-visible:outline-paper" href="/">Voltar ao início</a></p>
        <ReturnCountdown after={400 + lastAt(response) + 600} homeId="voltar" />
      </>}
    >
      <div className="max-w-[720px]"><LinkRows items={destinations} /></div>
    </Subpage>
  );
}
