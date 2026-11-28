import { docsNav } from '$lib/docs/nav';
import type { DocSource, NavItem, ResolvedNav } from '$lib/types/docs';
/** Validate curated links and collect every remaining page under Internals. */
export const resolveNav = (sources: readonly DocSource[]): ResolvedNav => {
	const bySlug = new Map(sources.map(source => [source.slug, source]));
	const included = new Set<string>();
	const link = (slug: string, label?: string): NavItem => {
		const source = bySlug.get(slug);
		if (source === undefined) throw new Error('docs nav references missing doc: ' + slug);
		included.add(slug);
		return { slug, label: label ?? source.title, href: '/docs/' + slug + '/', excerpt: source.excerpt };
	};
	const groups = docsNav.map(group => ({
		...group,
		items: group.items.map(item => (typeof item === 'string' ? link(item) : link(item.slug, item.label))),
	}));
	return [
		...groups,
		{
			label: 'Internals',
			collapsed: true,
			items: sources.filter(source => included.has(source.slug) === false).map(source => link(source.slug)),
		},
	];
};
