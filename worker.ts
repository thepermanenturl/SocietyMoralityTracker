// Security fix 2026-12-04: the open Gemini proxy routes (/api/chat, /api/prism/refract) were removed.
// They had no auth, no rate limit and wildcard CORS, so anyone could spend the owner's Gemini quota.
// The guarded replacement (/api/guide with Durable Object limits) lives on the 'journey' branch.
// The news pass-through now forwards only GET requests for the two read routes.

export interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

const CORTEX_ORIGIN = 'https://cortex-organ-516655590388.us-central1.run.app';
const NEWS_READ_PATHS = new Set(['/api/news', '/api/news/triad']);

const json = (body: unknown, status: number): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      if (request.method !== 'GET') return json({ error: 'method_not_allowed' }, 405);
      return json({ status: 'ok', service: 'Socrates (Cloudflare Edge)', timestamp: new Date().toISOString() }, 200);
    }

    if (NEWS_READ_PATHS.has(url.pathname)) {
      if (request.method !== 'GET') return json({ error: 'method_not_allowed' }, 405);
      try {
        const upstream = await fetch(`${CORTEX_ORIGIN}${url.pathname}${url.search}`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        return new Response(upstream.body, {
          status: upstream.status,
          headers: { 'Content-Type': upstream.headers.get('Content-Type') ?? 'application/json', 'Cache-Control': 'no-store' },
        });
      } catch {
        return json({ error: 'upstream_unavailable' }, 502);
      }
    }

    if (url.pathname.startsWith('/api/')) return json({ error: 'not_found' }, 404);

    return env.ASSETS.fetch(request);
  },
};
