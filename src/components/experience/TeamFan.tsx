'use client';

import type { CSSProperties } from 'react';
import { m } from 'framer-motion';
import { teamMembers } from '../../data/team';
import { services } from '../../data/services';
import { Arrow } from './Arrow';
import './team-fan.css';

const tilts = ['-6deg', '-2deg', '2deg', '6deg'] as const;

function serviceFor(memberId: (typeof teamMembers)[number]['id']) {
  return services.find((service) => service.memberId === memberId)!;
}

/** #a-gente: the four people at once. Each card opens its own profile, in flow, with no scroll stage. */
export function TeamFan() {
  return <section id="a-gente" aria-label="A gente" className="team-fan" style={{ '--person-kicker-size': '14px' } as CSSProperties}>
    <div className="section-shell">
      <p className="team-fan-hint">Escolha um cartão para ver o perfil de cada pessoa.</p>
      <ul className="team-fan-list">
        {teamMembers.map((member, index) => {
          const service = serviceFor(member.id);
          return <li key={member.id} className="team-card-slot" style={{ '--tilt': tilts[index] } as CSSProperties}>
            <m.details name="team-fan" className="team-card" data-member={member.id} layout transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
              <summary className="team-card-summary">
                <span className="team-card-figure">
                  <img className="team-card-photo" src={member.portrait.src} alt={member.portrait.alt} width={member.portrait.width} height={member.portrait.height} loading="lazy" decoding="async" draggable={false} />
                </span>
                <span className="person-kicker team-card-kicker">Prazer,</span>
                <h2 className="team-card-name" translate="no">{member.name}<span className="team-card-dot" aria-hidden="true">.</span></h2>
                <span className="team-card-signature">{member.signature}</span>
                <span className="team-card-cta" aria-hidden="true">
                  <span className="team-card-cta-open">Ver perfil</span>
                  <span className="team-card-cta-close">Fechar</span>
                  <Arrow direction="down" />
                </span>
              </summary>
              <div className="team-card-back">
                <span className="team-card-label">Serviço</span>
                <span className="team-card-service">{service.kicker}</span>
                <span className="team-card-phrase">{service.phrase}</span>
                <span className="team-card-label">Biografia</span>
                <span className="team-card-bio">*** TEXTO AQUI ***</span>
              </div>
            </m.details>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}
