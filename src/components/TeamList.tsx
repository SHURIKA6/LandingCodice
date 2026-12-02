import { landing } from '../data/landing';
import { siteContent, whatsappUrl } from '../data/site';
import { teamMembers } from '../data/team';
import type { TeamMember } from '../data/team';
import { Arrow } from './experience/Arrow';

/** The home's portrait with its offset field, without the `person-portrait` class: the home sizes that one for its
 *  own stage. Same square crop as there; Jose Vitor's file is taller than wide, so it keeps the higher position. */
function Portrait({ member, className }: { member: TeamMember; className: string }) {
  return <figure className={`relative aspect-square before:absolute before:inset-[10px_-10px_-10px_10px] before:z-[-1] before:bg-mist before:content-[''] ${className}`}>
    <img className={`h-full w-full object-cover ${member.id === 'jose-vitor' ? 'object-[50%_20%]' : ''}`} src={member.portrait.src} alt={member.portrait.alt} width={member.portrait.width} height={member.portrait.height} />
  </figure>;
}

const name = 'font-heading text-[length:clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-[1.1] tracking-[-.04em]';

/** The four people, in the home's order, as portraits. */
export function TeamPortraits() {
  return <ul role="list" className="m-0 grid grid-cols-2 gap-x-6 gap-y-10 p-0 [list-style:none] md:gap-x-10 lg:grid-cols-4">
    {teamMembers.map(member => <li key={member.id}>
      <Portrait member={member} className="mr-2.5" />
      <h2 className={`mt-6 ${name}`} translate="no">{member.name}</h2>
      <p className="mt-2 text-[0.9375rem] text-quiet">{member.signature}</p>
    </li>)}
  </ul>;
}

/** The four people with their direct contacts: the WhatsApp number and the GitHub profile of each. */
export function TeamContacts() {
  return <ul role="list" className="m-0 grid p-0 [list-style:none] lg:grid-cols-2 lg:gap-x-16">
    {teamMembers.map(member => {
      const founder = siteContent.founders.find(person => person.id === member.id)!;
      return <li key={member.id} className="flex items-start gap-6 border-t border-t-line py-8 md:gap-8">
        <Portrait member={member} className="w-[88px] shrink-0 md:w-[144px]" />
        <div className="min-w-0">
          <h2 className={name} translate="no">{member.name}</h2>
          <p className="mt-1.5 mb-2 text-[0.9375rem] text-quiet">{member.signature}</p>
          <p className="text-[1.0625rem] font-semibold">{founder.phoneLabel}</p>
          <p className="flex flex-wrap gap-x-7">
            <a className="text-link" href={whatsappUrl(founder.whatsappNumber, landing.contactMessage)} target="_blank" rel="noopener noreferrer">WhatsApp<Arrow direction="external" /><span className="sr-only"> de {member.name} (abre em outra aba)</span></a>
            {founder.githubHref && <a className="text-link" href={founder.githubHref} target="_blank" rel="noopener noreferrer">GitHub<Arrow direction="external" /><span className="sr-only"> de {member.name} (abre em outra aba)</span></a>}
          </p>
        </div>
      </li>;
    })}
  </ul>;
}

/** Who built this site (/devs): the people with commits here, with the face, the signature and the GitHub. */
export function TeamCredits({ ids }: { ids: readonly TeamMember['id'][] }) {
  return <ul role="list" className="m-0 grid p-0 [list-style:none] md:grid-cols-2 md:gap-x-12 lg:gap-x-16">
    {ids.map(id => {
      const member = teamMembers.find(person => person.id === id)!;
      const founder = siteContent.founders.find(person => person.id === id)!;
      return <li key={id} className="flex items-center gap-6 border-t border-t-line py-8 md:gap-8">
        <Portrait member={member} className="w-[96px] shrink-0 md:w-[144px]" />
        <div className="min-w-0">
          <h3 className={name} translate="no">{member.name}</h3>
          <p className="mt-1.5 mb-1 text-[0.9375rem] text-quiet">{member.signature}</p>
          {founder.githubHref && <a className="text-link" href={founder.githubHref} target="_blank" rel="noopener noreferrer">GitHub<Arrow direction="external" /><span className="sr-only"> de {member.name} (abre em outra aba)</span></a>}
        </div>
      </li>;
    })}
  </ul>;
}
