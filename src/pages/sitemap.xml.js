// Gera o sitemap.xml com a página inicial e as páginas de projeto.
import { site } from '../data/site.js';
import { projetos } from '../data/projetos.js';

export function GET() {
  const hoje = new Date().toISOString().slice(0, 10);
  const urls = ['/', ...projetos.map((p) => `/projetos/${p.slug}/`)];
  const corpo = urls
    .map((u) => `  <url><loc>${site.url}${u}</loc><lastmod>${hoje}</lastmod></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${corpo}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
