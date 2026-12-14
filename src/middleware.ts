// Po wygenerowaniu każdej strony: twarde spacje po krótkich słowach i liczbach (src/lib/nb.ts).
import { defineMiddleware } from 'astro:middleware';
import { nbHtml } from './lib/nb';

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  const headers = new Headers(res.headers); headers.delete('content-length');
  return new Response(nbHtml(await res.text()), { status: res.status, headers });
});
