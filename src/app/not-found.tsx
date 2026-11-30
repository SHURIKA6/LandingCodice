import { Subpage } from '../components/Subpage';
import { LinkRows } from '../components/LinkRows';
import { landing } from '../data/landing';

/** The home's sections, as ways forward from an address that does not exist. */
const destinations = [...landing.navigation, landing.menuContact].map(link => ({ href: `/${link.href}`, name: link.label }));

export default function NotFound() {
  return (
    <Subpage
      back={false}
      title={<>Esse caminho ainda <em>não existe.</em></>}
      lead={<a className="button button-primary focus-visible:outline-paper" href="/">Voltar ao início</a>}
    >
      <div className="max-w-[720px]"><LinkRows items={destinations} /></div>
    </Subpage>
  );
}
