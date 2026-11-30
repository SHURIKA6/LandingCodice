/**
 * Declarative wordmark for the closing (#contato).
 * Renders the same `.footer-letters > .footer-letter > .footer-letter-ink` tree that
 * MotionChapter animates, without manual DOM mutation. SSR shows the plain word;
 * CSS/JS enhance it. Decorative: hidden from assistive tech, never translated.
 */
export function FooterWord() {
  const letters = ['c', 'o', 'd', 'i', 'c', 'e'] as const;
  return (
    <div
      className="footer-word font-heading font-bold tracking-[-.085em] leading-[.82] flex [align-items:start] gap-5 overflow-visible mt-auto pt-[clamp(12px,2svh,64px)] text-[length:clamp(140px,24vw,370px)] lg:text-[length:min(calc((100vw-112px)/2.75),436px,calc((100svh-360px)*1.22))] lg:[grid-area:2/1/3/-1] lg:[@media(max-height:820px)]:pt-1 max-md:text-[length:33vw] max-md:gap-2.5 max-md:pt-5 max-md:[@media(max-height:720px)]:pt-2.5"
      aria-hidden="true"
      translate="no"
    >
      <span className="footer-letters">
        {letters.map((letter, index) => (
          <span key={index} className="footer-letter">
            <span className="footer-letter-ink">{letter}</span>
          </span>
        ))}
      </span>
    </div>
  );
}
