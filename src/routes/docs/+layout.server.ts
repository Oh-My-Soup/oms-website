import { listDocs } from '$lib/server/docs';
import { resolveNav } from '$lib/server/nav';
/** Resolve the sidebar against the committed documentation corpus. */
export const load = async () => ({ nav: resolveNav(await listDocs()) });
