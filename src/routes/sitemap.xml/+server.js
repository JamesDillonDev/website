import { pageMetadata, siteUrl } from '$lib/seo.js';

export const prerender = true;

export function GET() {
	const urls = Object.keys(pageMetadata)
		.map((path) => `\t<url><loc>${new URL(path, siteUrl).href}</loc></url>`)
		.join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } }
	);
}
