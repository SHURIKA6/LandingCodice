'use client';

import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { teamMembers } from '../../data/team';
import { services } from '../../data/services';
import { Arrow } from './Arrow';
import './team-fan.css';

const tilts = ['-7deg', '-2deg', '2deg', '7deg'] as const;
const rises = ['16px', '4px', '4px', '16px'] as const;

const noSubscribe = () => () => {};
/** False on the server and in the first client render, true after hydration: the flip controls and inert faces wait for it. */
function useHydrated() {
  return useSyncExternalStore(noSubscribe, () => true, () => false);
}

/** Without JavaScript the buttons do nothing, so their text goes and both faces stay in the page flow. */
const noScriptStyles = `
.team-fan .team-card-trigger,.team-fan .team-card-close,.team-fan .team-card-cta,.team-fan .team-card-back .team-card-figure{display:none!important}
.team-fan .team-card-flip{display:block!important;transform:none!important;transform-style:flat!important}
.team-fan .team-card-face{position:static!important;grid-area:auto!important;transform:none!important;visibility:visible!important;backface-visibility:visible!important}
.team-fan .team-card-front{border-bottom:0!important;border-radius:12px 12px 0 0!important}
.team-fan .team-card-back{border-top:1px solid var(--line)!important;border-radius:0 0 12px 12px!important;margin-top:-1px}
`;

function serviceFor(memberId: (typeof teamMembers)[number]['id']) {
  return services.find((service) => service.memberId === memberId)!;
}

/** #a-gente: four cards at once. Each card turns to its own back; the open one centers and rises. */
export function TeamFan() {
  const hydrated = useHydrated();
  const [openId, setOpenId] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const pendingFocus = useRef<{ id: string; part: 'close' | 'trigger' } | null>(null);

  useEffect(() => {
    const pending = pendingFocus.current;
    if (!pending) return;
    pendingFocus.current = null;
    const part = pending.part === 'close' ? '.team-card-close' : '.team-card-trigger';
    list.current?.querySelector<HTMLElement>(`[data-member="${pending.id}"] ${part}`)?.focus({ preventScroll: true });
  }, [openId]);

  const choose = (id: string) => {
    pendingFocus.current = { id, part: 'close' };
    setOpenId(id);
  };
  const close = (id: string) => {
    pendingFocus.current = { id, part: 'trigger' };
    setOpenId(null);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === 'Escape' && openId) {
      event.preventDefault();
      close(openId);
      return;
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const triggers = [...event.currentTarget.querySelectorAll<HTMLElement>('.team-card-trigger')].filter((node) => !node.closest('[inert]'));
    const current = triggers.indexOf(document.activeElement as HTMLElement);
    if (current < 0) return;
    event.preventDefault();
    triggers[(current + (event.key === 'ArrowRight' ? 1 : -1) + triggers.length) % triggers.length].focus();
  };

  /** Mouse only: the glow on a card's front follows the pointer through two CSS variables (no React state). */
  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== 'mouse') return;
    const front = (event.target as HTMLElement).closest<HTMLElement>('.team-card-front');
    if (!front) return;
    const box = front.getBoundingClientRect();
    front.style.setProperty('--spot-x', `${event.clientX - box.left}px`);
    front.style.setProperty('--spot-y', `${event.clientY - box.top}px`);
  };

  return <section id="a-gente" aria-label="A gente" className="team-fan" style={{ '--person-kicker-size': '0.875rem' } as CSSProperties}>
    <noscript><style>{noScriptStyles}</style></noscript>
    <div className="section-shell">
      <p className="team-fan-hint">Escolha um cartão para ver o perfil de cada pessoa.</p>
      <ul ref={list} className="team-fan-list" onKeyDown={onKeyDown} onPointerMove={onPointerMove}>
        {teamMembers.map((member, index) => {
          const service = serviceFor(member.id);
          const isOpen = openId === member.id;
          const backId = `team-back-${member.id}`;
          return <li key={member.id} className="team-card-slot" data-open={String(isOpen)}
            style={{ '--tilt': tilts[index], '--rise': rises[index], '--i': index } as CSSProperties}>
            <article className="team-card" data-member={member.id} data-open={String(isOpen)}>
              <div className="team-card-flip">
                <div className="team-card-face team-card-front" inert={hydrated && isOpen}>
                  <div className="team-card-front-body">
                    <span className="team-card-figure">
                      <img className="team-card-photo" src={member.portrait.src} alt={member.portrait.alt} width={member.portrait.width} height={member.portrait.height} loading="lazy" decoding="async" draggable={false} />
                    </span>
                    <span className="person-kicker team-card-kicker">Prazer,</span>
                    <h2 className="team-card-name" translate="no">{member.name}<span className="team-card-dot" aria-hidden="true">.</span></h2>
                    <span className="team-card-signature">{member.signature}</span>
                    <span className="team-card-cta" aria-hidden="true"><span>Ver perfil</span><Arrow direction="down" /></span>
                  </div>
                  <button type="button" className="team-card-trigger" aria-label={`Ver perfil de ${member.name}`} aria-expanded={isOpen} aria-controls={backId} onClick={() => choose(member.id)} />
                </div>
                <div className="team-card-face team-card-back" id={backId} inert={hydrated && !isOpen} onClick={() => close(member.id)}>
                  <div className="team-card-back-body">
                    <span className="team-card-figure">
                      <img className="team-card-photo" src={member.portrait.src} alt="" width={member.portrait.width} height={member.portrait.height} loading="lazy" decoding="async" draggable={false} />
                    </span>
                    <p className="team-card-back-name" translate="no">{member.name}</p>
                    <p className="team-card-back-signature">{member.signature}</p>
                    <span className="team-card-label">Serviço</span>
                    <span className="team-card-service">{service.kicker}</span>
                    <span className="team-card-phrase">{service.phrase}</span>
                  </div>
                  <button type="button" className="team-card-close" aria-label={`Fechar perfil de ${member.name}`}>Fechar <Arrow direction="up" /></button>
                </div>
              </div>
            </article>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}
