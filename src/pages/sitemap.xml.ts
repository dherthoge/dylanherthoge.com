import type { APIRoute } from 'astro';

// A plain /sitemap.xml next to the integration's /sitemap-index.xml, because
// many crawlers and AI tools only ever try the conventional path.
export const prerender = true;

const PAGES = ['/', '/llms.txt'];

export const GET: APIRoute = ({ site }) => {
	const lastmod = new Date().toISOString().slice(0, 10);
	const urls = PAGES.map(
		(path) => `  <url><loc>${new URL(path, site).href}</loc><lastmod>${lastmod}</lastmod></url>`,
	).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
