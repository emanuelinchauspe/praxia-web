// Sitemap a mano: con build.format 'file' las URLs llevan .html, y el
// Inicio va como "/", igual que su canonical (ver Sitio.astro).
import type { APIRoute } from 'astro';

const FUERA = new Set(['gracias']); // noindex
const prioridad = (n: string) => PRIORIDAD[n] ?? (n === 'guias' || n.startsWith('guia-') ? '0.6' : '0.3');
const PRIORIDAD: Record<string, string> = {
  index: '1.0', precios: '0.9', odontologia: '0.9', kinesiologia: '0.9',
  especialidades: '0.8', seguridad: '0.7', demo: '0.7',
};

export const GET: APIRoute = ({ site }) => {
  const paginas = Object.keys(import.meta.glob('./*.astro'))
    .map((f) => f.replace('./', '').replace('.astro', ''))
    .filter((n) => !FUERA.has(n))
    .sort((a, b) => Number(prioridad(b)) - Number(prioridad(a)));
  const hoy = new Date().toISOString().slice(0, 10);
  const urls = paginas.map((n) => {
    const loc = new URL(n === 'index' ? '/' : `${n}.html`, site).href;
    return `  <url><loc>${loc}</loc><lastmod>${hoy}</lastmod><priority>${prioridad(n)}</priority></url>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
