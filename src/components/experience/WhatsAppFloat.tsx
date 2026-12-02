import { landing } from '../../data/landing';
import './whatsapp-float.css';

/**
 * Owner, 28/11/2026: one floating WhatsApp button that follows the whole page; the only other one is
 * the closing's. A plain server-rendered link, so it works without script.
 */
export function WhatsAppFloat() {
  return <a className="whatsapp-float fixed z-[40] right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] grid h-[52px] w-[52px] place-items-center rounded-[50%] bg-blue text-paper border border-[rgb(247_249_252_/_.55)] [box-shadow:0_4px_12px_rgb(20_32_51_/_.2)] [transition:background_.2s] hover:bg-blue-hover focus-visible:[outline:3px_solid_var(--ink)] focus-visible:outline-offset-[3px] focus-visible:[box-shadow:0_0_0_3px_var(--paper),0_0_0_9px_var(--paper)] forced-colors:[border:1px_solid_LinkText] max-md:h-12 max-md:w-12 max-md:right-[max(12px,env(safe-area-inset-right))] max-md:bottom-[max(12px,env(safe-area-inset-bottom))] max-md:[&_svg]:h-[25px] max-md:[&_svg]:w-[25px]" href={landing.contactHref} target="_blank" rel="noopener noreferrer"
    aria-label="Conversar no WhatsApp (abre em outra aba)">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.75" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <path d="M8.9 7.8c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2.1.4 0 .5l-.6.8c-.1.2-.2.3 0 .6.6 1 1.5 1.9 2.7 2.5.3.1.5.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.2 1.2-.8 1.6-.6.5-1.5.7-2.5.4-1.6-.5-3-1.3-4.4-3.1-1-1.3-1.5-2.5-1.5-3.4 0-.9.5-1.7.9-2Z" fill="currentColor" />
    </svg>
  </a>;
}
