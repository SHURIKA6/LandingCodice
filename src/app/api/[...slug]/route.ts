import { jsonError, withRateLimit } from '../../../lib/api-errors';

export const GET = (request: Request) => withRateLimit(request, headers => jsonError(
  404,
  'resource_not_found',
  `No API resource matches "${new URL(request.url).pathname}".`,
  'See /api for the endpoint index, /openapi.json for the full specification, or /docs for documentation.',
  headers,
));
export const POST = GET;
export const PUT = GET;
export const PATCH = GET;
export const DELETE = GET;
