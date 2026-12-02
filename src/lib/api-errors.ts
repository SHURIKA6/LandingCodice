import { checkRateLimit } from './rate-limit.ts';

export interface ApiErrorBody {
  readonly type: string;
  readonly title: string;
  readonly status: number;
  readonly code: string;
  readonly message: string;
  readonly detail: string;
  readonly resolution: string;
}

const API_ERROR_TYPE_URL = 'https://landing-codice.vercel.app/docs#errors'; // public docs link, not SITE_URL

const jsonResponseHeaders: HeadersInit = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
};

function mergeHeaders(extra?: HeadersInit): HeadersInit {
  if (!extra) return jsonResponseHeaders;
  return { ...jsonResponseHeaders, ...extra };
}

export function jsonError(
  status: number,
  code: string,
  message: string,
  resolution: string,
  headers?: HeadersInit,
): Response {
  const body: ApiErrorBody = {
    type: API_ERROR_TYPE_URL,
    title: message,
    status,
    code,
    message,
    detail: message,
    resolution,
  };
  return Response.json(body, { status, headers: mergeHeaders(headers) });
}

export function apiJson(data: unknown, status = 200, headers?: HeadersInit): Response {
  return Response.json(data, { status, headers: mergeHeaders(headers) });
}

export function methodNotAllowed(allowed: readonly string[], headers?: HeadersInit): Response {
  return jsonError(
    405,
    'method_not_allowed',
    `This endpoint accepts ${allowed.join(', ')} only.`,
    `Retry the request with one of the allowed methods: ${allowed.join(', ')}.`,
    headers,
  );
}

/** Counts the request against the caller's limit; over it, a 429 instead of `respond`. */
export function withRateLimit(request: Request, respond: (headers: Record<string, string>) => Response): Response {
  const { allowed, headers } = checkRateLimit(request);
  if (!allowed) return jsonError(429, 'rate_limit_exceeded', 'Too many requests.', 'Retry after the number of seconds in the Retry-After header.', headers);
  return respond(headers);
}

/** A read-only JSON endpoint: rate limit, then `format` (only json), then the payload. */
export function jsonGet(request: Request, payload: () => unknown): Response {
  return withRateLimit(request, headers => {
    const format = new URL(request.url).searchParams.get('format');
    if (format !== null && format !== 'json') {
      return jsonError(400, 'unsupported_format', `Query parameter format must be "json", received "${format}".`, 'Omit the format parameter or send format=json.', headers);
    }
    return apiJson(payload(), 200, headers);
  });
}

/** Handler for the methods an endpoint does not accept. */
export const notAllowed = (allowed: readonly string[]) => (request: Request): Response =>
  withRateLimit(request, headers => methodNotAllowed(allowed, headers));
