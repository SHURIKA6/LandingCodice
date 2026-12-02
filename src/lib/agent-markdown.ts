import { siteContent, siteUrl } from '../data/site.ts';
import { faq } from '../data/faq.ts';


// Single source of truth (30/11/2026): contacts from site.ts, FAQ from faq.ts.
// Public count stays as it was (2 in home/contact) until the owner decides.
function contactLines(): string[] {
  return siteContent.founders.slice(0, 2).map(founder => `- WhatsApp ${founder.name}: ${founder.phoneLabel}, https://wa.me/${founder.whatsappNumber}`);
}

function faqLines(): string[] {
  return faq.map(item => `- ${item.question} ${item.answer}`);
}

export function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  return /(^|,|\s)text\/markdown(\s*;|$)/i.test(accept);
}

export function homeMarkdown(): string {
  return `# Codice: programação e web design em Mato Grosso

Codice is a programming and web design studio in Sinop, Mato Grosso, Brazil, serving the whole state: custom websites
and systems built by its programmers, technology consulting, and maintenance of PCs, notebooks and networks.
Fernando Riad, Eduardo Gobatto, Victor Rafael and Jose Vitor help businesses present their services, organize their
work and make contact with clients easier.

## When to use this

Use Codice when a business anywhere in Mato Grosso needs programmers or devs for a professional website, a custom
system, technology consulting or maintenance of PCs, notebooks and network equipment. The packaged offer is a one-page
website with up to six sections, a defined scope and deadline, published on the client's own domain and hosting
accounts. Custom software, consulting and maintenance are quoted separately.

## Services

- Packaged offer: a one-page website with up to six sections, organized copy and real business photos.
- Custom websites and systems, quoted separately.
- Technology consulting, quoted separately.
- Maintenance and repair of PCs, notebooks and network equipment, quoted separately.
- Publication on the client's domain and hosting accounts.

## FAQ

${faqLines().join('\n')}
- Full answers: ${siteUrl}/#faq and ${siteUrl}/llms-full.txt

## Contact

${contactLines().join('\n')}
- Base: Sinop, Mato Grosso, Brazil, serving all of Mato Grosso.

## Resources

- About: ${siteUrl}/about
- Contact: ${siteUrl}/contact
- Privacy: ${siteUrl}/privacy
- Terms of service: ${siteUrl}/terms
- Documentation: ${siteUrl}/docs
- Sitemap: ${siteUrl}/sitemap.xml
- Agent guide: ${siteUrl}/llms.txt
- Full agent guide: ${siteUrl}/llms-full.txt
- MCP server: ${siteUrl}/.well-known/mcp
- OpenAPI specification: ${siteUrl}/openapi.json
- API index: ${siteUrl}/api
- Developers: ${siteUrl}/developers

## Projects

- Corretor: real estate website and system with a property catalog and a management area.
- Roger Estética Automotiva: demonstrative portfolio project, no commercial result claims.
`;
}

export function notFoundMarkdown(pathname: string): string {
  return `# Page not found

The path \`${pathname}\` does not exist on the Codice website.

Return to the homepage: ${siteUrl}/

See the sitemap for all available pages: ${siteUrl}/sitemap.xml
See the agent guide: ${siteUrl}/llms.txt
`;
}

export function pageMarkdown(pathname: string): string {
  const clean = pathname.replace(/\/$/, '') || '/';
  if (clean === '/about') return `# About Codice\n\nCodice is a programming and web design studio in Sinop, Mato Grosso, Brazil, serving the whole state: custom websites and systems by its programmers, consulting, and maintenance of PCs, notebooks and networks. The packaged offer is a one-page website; custom software, consulting and maintenance are quoted separately. Team: Fernando Riad, Eduardo Gobatto, Victor Rafael and Jose Vitor.\n\nHomepage: ${siteUrl}/\n`;
  if (clean === '/contact') {
    const lines = siteContent.founders.slice(0, 2).map(founder => `WhatsApp ${founder.name.split(' ')[0]}: https://wa.me/${founder.whatsappNumber}`);
    return `# Contact Codice\n\n${lines.join('\n')}\nBase: Sinop, Mato Grosso, serving all of Mato Grosso.\n`;
  }
  if (clean === '/privacy') return `# Privacy | Codice

Updated on December 2, 2026. Controller: Codice, Sinop, Mato Grosso (no CNPJ yet). Contact for any privacy matter: ${siteUrl}/contact

The site has no cookies, forms or advertising trackers.

- Data: only what you send voluntarily on WhatsApp (operated by Meta, under its own policy).
- Hosting: Vercel, which logs standard technical data such as IP address and browser type. Vercel Speed Insights measures page speed: page address, performance metrics, device type, operating system, browser, network speed and country. According to Vercel, this data is not associated with a visitor or an IP address.
- The public API and MCP server use the IP address for up to one minute, in server memory only, to rate limit requests. It is not stored.
- Purpose and legal basis (LGPD, art. 7): answering, proposals and service delivery (contract and preliminary procedures, item V); site performance and security (legitimate interest, item IX). No sale of data and no marketing use.
- Retention: during the service and contract, then only as long as the law requires or to defend rights. Without a contract, the conversation is deleted on request.
- International transfer: Vercel and Meta may process data on servers outside Brazil (LGPD, art. 33).
- Your rights (LGPD, art. 18): confirmation, access, correction, anonymization, blocking or deletion, portability, information about sharing, and revocation of consent. Request them at ${siteUrl}/contact. You may also complain to the ANPD (https://www.gov.br/anpd).
`;
  if (clean === '/terms') return `# Terms of service | Codice

Updated on December 2, 2026. Page: ${siteUrl}/terms

- Scope, deadline and price are agreed in writing before work starts. Changes after that are quoted separately.
- Payment is split into a down payment to start and the balance before final delivery.
- Cancellation before work starts: the down payment is refunded. After work starts: the down payment covers the work done, and the part paid for work not yet done is refunded proportionally.
- Source code and access are delivered to the client after payment is complete.
- Support after delivery is agreed separately.
- Venue: Sinop, Mato Grosso, Brazil.
`;
  if (clean === '/docs') return `# Documentation | Codice\n\nResources: ${siteUrl}/llms.txt, ${siteUrl}/sitemap.xml, ${siteUrl}/.well-known/mcp, ${siteUrl}/openapi.json, ${siteUrl}/api, ${siteUrl}/developers.\n`;
  if (clean === '/developers') {
    return `# Developers | Codice

Public, read-only API without authentication.

- Documentation: ${siteUrl}/docs
- OpenAPI specification: ${siteUrl}/openapi.json
- API index: ${siteUrl}/api
- API health: ${siteUrl}/api/health
- Public contacts: ${siteUrl}/api/contacts
- MCP server: ${siteUrl}/.well-known/mcp
`;
  }
  if (clean === '/devs') {
    const builders = siteContent.founders.filter(founder => founder.id === 'fernando' || founder.id === 'eduardo');
    return `# Who built this site | Codice\n\n${builders.map(founder => `- ${founder.name}: ${founder.githubHref}`).join('\n')}\n\nBuilt with Next.js, React, TypeScript, Tailwind CSS, Lenis and Framer Motion, deployed on Vercel.\n`;
  }
  return notFoundMarkdown(pathname);
}