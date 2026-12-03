// Gera o robots.txt com o endereço certo do sitemap (vem do astro.config.mjs).
import { site } from '../data/site.js';

export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
