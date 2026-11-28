import { listDocs } from '$lib/server/docs';
import { resolveNav } from '$lib/server/nav';
import type { PageServerLoad } from './$types';

/** Show curated groups on the index while retaining the full sidebar. */
export const load: PageServerLoad = async () => {
	const nav = resolveNav(await listDocs());

	return {
		groups: nav.filter(group => group.collapsed !== true),
	};
};
