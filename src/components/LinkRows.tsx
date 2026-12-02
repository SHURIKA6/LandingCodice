import { Arrow } from './experience/Arrow';

export type LinkRow = { readonly href: string; readonly name: string; readonly note?: string };

/** A list of destinations, ruled like the home's questions: the name in the heading face, what it holds under
 *  it, and the arrow that marks each whole row as a link. */
export function LinkRows({ items }: { items: readonly LinkRow[] }) {
  return <ul role="list" className="m-0 border-t border-t-line p-0 [list-style:none]">
    {items.map(item => <li key={item.href} className="border-b border-b-line">
      <a href={item.href} className="group flex min-h-18 items-center justify-between gap-6 py-3 hover:text-blue">
        <span className="min-w-0 [overflow-wrap:anywhere]">
          <span className="block font-heading text-[1.25rem] font-medium leading-[1.25] tracking-[-.03em]">{item.name}</span>{' '}
          {item.note && <span className="block text-[0.9375rem] leading-[1.5] text-quiet">{item.note}</span>}
        </span>
        <span className="transition-transform duration-200 group-hover:translate-x-1 [&_svg]:size-5"><Arrow /></span>
      </a>
    </li>)}
  </ul>;
}
