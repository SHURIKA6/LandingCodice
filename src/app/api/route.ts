import { jsonGet, notAllowed } from '../../lib/api-errors';

const API_INDEX = {
  name: 'Codice',
  description: 'Public API of Codice, a web design and technology studio in Sinop, Mato Grosso, Brazil. Read-only and authentication-free.',
  version: '1.0.0',
  documentation: '/docs',
  openapi: '/openapi.json',
  endpoints: [
    { path: '/api', methods: ['GET'], description: 'Index of the public API.' },
    { path: '/api/health', methods: ['GET'], description: 'Health status and server version.' },
    { path: '/api/contacts', methods: ['GET'], description: 'Public team contact information.' },
  ],
};

export const GET = (request: Request) => jsonGet(request, () => API_INDEX);
export const POST = notAllowed(['GET']);
export const PUT = POST;
export const PATCH = POST;
export const DELETE = POST;
