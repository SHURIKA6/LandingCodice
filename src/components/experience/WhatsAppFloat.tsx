import { landing } from '../../data/landing';
import './whatsapp-float.css';

/**
 * Owner, 28/11/2026: one floating WhatsApp button that follows the whole page; the only other one is
 * the closing's. A plain server-rendered link, so it works without script.
 */
export function WhatsAppFloat() {
  return <a className="whatsapp-float" href={landing.contactHref} target="_blank" rel="noopener noreferrer"
    aria-label="Conversar no WhatsApp (abre em outra aba)">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8.9 7.8c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2.1.4 0 .5l-.6.8c-.1.2-.2.3 0 .6.6 1 1.5 1.9 2.7 2.5.3.1.5.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.4.4 0 .5-.2 1.2-.8 1.6-.6.5-1.5.7-2.5.4-1.6-.5-3-1.3-4.4-3.1-1-1.3-1.5-2.5-1.5-3.4 0-.9.5-1.7.9-2Z" fill="currentColor" />
    </svg>
  </a>;
}
