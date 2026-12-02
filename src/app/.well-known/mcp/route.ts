import { handleMcp } from '../../../lib/mcp-handler';
import { jsonError } from '../../../lib/api-errors';
import { checkRateLimit } from '../../../lib/rate-limit';

export const dynamic = 'force-dynamic';

async function GET(request: Request): Promise<Response> {
  const rateLimit = checkRateLimit(request);
  if (!rateLimit.allowed) {
    return jsonError(429, 'rate_limit_exceeded', 'Too many requests.', 'Retry after the number of seconds in the Retry-After header.', rateLimit.headers);
  }
  const response = await handleMcp(request);
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(rateLimit.headers)) headers.set(key, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export { GET, GET as POST, GET as OPTIONS };
