import { siteContent } from '../../../data/site';
import { jsonGet, notAllowed } from '../../../lib/api-errors';

function contactsPayload() {
  return {
    studio: 'Codice',
    location: 'Sinop, Mato Grosso, Brazil',
    contacts: siteContent.founders.map(founder => ({
      name: founder.name,
      phone: founder.phoneLabel,
      whatsapp: `https://wa.me/${founder.whatsappNumber}`,
      ...(founder.githubHref ? { github: founder.githubHref } : {}),
    })),
  };
}

export const GET = (request: Request) => jsonGet(request, contactsPayload);
export const POST = notAllowed(['GET']);
export const PUT = POST;
export const PATCH = POST;
export const DELETE = POST;
