import { Arrow } from './Arrow';
import { FooterWord } from './FooterWord';

const legal = [['Sobre', '/about'], ['Contato', '/contact'], ['Privacidade', '/privacy'], ['Termos', '/terms']] as const;

/** The site's last lines: the full-width wordmark and the colophon, shared by the home closing and the reading
 *  pages. `away` is for those pages, where "início" and the questions live on another address. */
export function ClosingFoot({ away = false }: { away?: boolean }) {
  return <>
    <FooterWord />
    <footer className="colophon relative z-[1] flex flex-wrap items-center justify-between gap-x-8 gap-y-0 pr-14 md:max-[1359px]:justify-start min-[1360px]:pr-0 py-[clamp(8px,1.6svh,28px)] mt-[clamp(12px,2svh,42px)] border-t border-t-blue-soft text-[0.75rem] lg:[grid-area:3/1/4/-1] lg:[@media(max-height:820px)]:mt-2 lg:[@media(max-height:820px)]:py-1.5 max-md:grid-cols-[1fr_1fr] max-md:flex-wrap max-md:gap-x-1.5 max-md:gap-y-0 max-md:mt-[clamp(10px,1.8svh,20px)] max-md:pt-0.5 max-md:pb-[max(14px,env(safe-area-inset-bottom))] max-md:pl-0 max-md:pr-0 max-md:text-[0.75rem]"><a className="inline-flex items-center gap-4.5 min-h-11 whitespace-nowrap max-md:[grid-column:1/-1]" href={away ? '/' : '#inicio'}>De volta ao início <Arrow direction="up" /></a><a className="inline-flex items-center gap-4.5 min-h-11 whitespace-nowrap max-md:[grid-column:1/-1]" href={away ? '/#faq' : '#faq'}>Perguntas frequentes <Arrow /></a><a className="inline-flex items-center gap-4.5 min-h-11 whitespace-nowrap max-md:[grid-column:1/-1]" href="/docs">Documentação e API <Arrow /></a><a className="inline-flex items-center gap-4.5 min-h-11 whitespace-nowrap min-w-11 max-md:mr-2 max-md:[grid-column:1/-1]" href="/devs">Créditos <Arrow /></a><nav aria-label="Sobre e políticas" className="-mx-2 flex shrink-0 flex-wrap items-center gap-x-1 max-md:[flex:1_0_calc(100%-64px)] max-md:gap-x-0">{legal.map(([label, href]) => <a key={href} className="inline-flex items-center justify-center min-h-11 min-w-11 px-2 opacity-80 hover:opacity-100 focus-visible:opacity-100" href={href}>{label}</a>)}</nav><p className="max-md:[flex:0_0_calc(100%-64px)] max-md:text-[0.75rem] max-md:leading-[1.6] max-md:text-left"><span className="max-md:whitespace-nowrap">Sinop, Mato Grosso.</span> <span className="max-md:whitespace-nowrap">Atendemos todo o MT</span></p><small className="text-[0.75rem] max-md:[flex:0_0_calc(100%-64px)] max-md:text-[0.75rem] max-md:leading-[1.6] max-md:text-left">© {new Date().getFullYear()} Codice</small></footer>
  </>;
}
