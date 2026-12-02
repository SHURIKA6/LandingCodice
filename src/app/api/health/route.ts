import { jsonGet, notAllowed } from '../../../lib/api-errors';

export const GET = (request: Request) => jsonGet(request, () => ({
  status: 'ok',
  service: 'Codice',
  version: '0.1.0',
  time: new Date().toISOString(),
}));
export const POST = notAllowed(['GET']);
export const PUT = POST;
export const PATCH = POST;
export const DELETE = POST;
