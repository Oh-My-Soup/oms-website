import { error } from '@sveltejs/kit';
import { listDocs, loadDoc } from '$lib/server/docs';
import { resolveNav } from '$lib/server/nav';
import type { EntryGenerator, PageServerLoad } from './$types';
/** Prerender every source document, including those outside curated groups. */
export const entries: EntryGenerator = async () => (await listDocs()).map(doc => ({ slug: doc.slug }));
/** Load a document and its neighbours in sidebar order. */
export const load: PageServerLoad = async ({ params }) => {
	const slug = params.slug.replace(/\/$/, '');
	const doc = await loadDoc(slug);
	if (doc === undefined) error(404, 'No doc at this path');
	const items = resolveNav(await listDocs()).flatMap(group => group.items);
	const index = items.findIndex(item => item.slug === slug);
	return { ...doc, prev: items[index - 1], next: items[index + 1] };
};
