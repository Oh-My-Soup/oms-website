import { listDocs } from '$lib/server/docs';
import { site } from '$lib/site';

/** Emit the sitemap as a static file alongside prerendered pages. */
export const prerender = true;

/** Include every prerendered public route in the sitemap. */
export const GET = async () => {
	const paths = ['/', '/docs/', '/changelog/', ...(await listDocs()).map(doc => '/docs/' + doc.slug + '/')];
	const urls = paths.map(route => '<url><loc>' + site.url + route + '</loc></url>').join('');
	return new Response(
		'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
			urls +
			'</urlset>',
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
	);
};
