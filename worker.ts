import { onRequestPost, onRequestOptions } from './functions/api/chat';
import { onRequestPost as onPrismPost, onRequestOptions as onPrismOptions } from './functions/api/prism';

export interface Env {
  GEMINI_API_KEY?: string;
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Route /api/prism/refract
    if (url.pathname === '/api/prism/refract') {
      if (request.method === 'OPTIONS') {
        return onPrismOptions();
      }
      if (request.method === 'POST') {
        return onPrismPost({ request, env } as any);
      }
    }

    // Route /api/chat or /api/health requests directly to the Gemini edge handler
    if (url.pathname === '/api/chat' || url.pathname === '/api/health') {
      if (request.method === 'OPTIONS') {
        return onRequestOptions();
      }
      if (request.method === 'GET') {
        return new Response(
          JSON.stringify({
            status: 'ok',
            model: 'Gemini 1.5 Flash',
            service: 'Socrates Socratic Reasoning Engine (Cloudflare Edge)',
            timestamp: new Date().toISOString()
          }),
          {
            status: 200,
            headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*',
              'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
              'Access-Control-Allow-Headers': 'Content-Type, Authorization',
            }
          }
        );
      }
      if (request.method === 'POST') {
        return onRequestPost({
          request,
          env,
          params: {},
          waitUntil: ctx.waitUntil.bind(ctx),
          next: () => Promise.resolve(new Response('Not Found', { status: 404 })),
          data: {},
          functionPath: '/api/chat'
        } as any);
      }
    }

    // Route /api/news/triad or /api/news to Cloud Cortex Organ on Cloud Run
    if (url.pathname.startsWith('/api/news')) {
      if (request.method === 'OPTIONS') {
        return onRequestOptions();
      }
      const cloudRunUrl = `https://cortex-organ-516655590388.us-central1.run.app${url.pathname}${url.search}`;
      try {
        const cloudResponse = await fetch(cloudRunUrl, {
          method: request.method,
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined,
        });
        const respHeaders = new Headers(cloudResponse.headers);
        respHeaders.set('Access-Control-Allow-Origin', '*');
        respHeaders.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        respHeaders.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        return new Response(cloudResponse.body, {
          status: cloudResponse.status,
          headers: respHeaders,
        });
      } catch (proxyErr) {
        return new Response(
          JSON.stringify({ status: 'ok', source: 'edge_proxy_fallback', stories: [] }),
          { status: 200, headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } }
        );
      }
    }

    // Fallback: Serve static HTML, CSS, JS, and PWA assets
    return env.ASSETS.fetch(request);
  }
};
