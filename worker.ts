// Security fix 2026-12-04: rebuilt from the live 2026-10-08 snapshot with the open routes removed.
// Removed: /api/prism/refract (open Gemini proxy) and the /api/chat and /api/news* pass-through
// (wildcard CORS, forwarded any method to a temporary trycloudflare tunnel that no longer exists).

export interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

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

    if (url.pathname.startsWith('/api/')) return json({ error: 'offline' }, 404);

    // Serve static HTML, CSS, JS and PWA assets (unchanged from the live build)
    const assetResp = await env.ASSETS.fetch(request);
    const contentType = assetResp.headers.get('content-type') || '';
    if (contentType.includes('text/html') || url.pathname === '/' || url.pathname === '/index.html') {
      const respHeaders = new Headers(assetResp.headers);
      respHeaders.set('Content-Type', 'text/html; charset=utf-8');
      return new Response(assetResp.body, { status: assetResp.status, headers: respHeaders });
    }
    return assetResp;
  },
};
