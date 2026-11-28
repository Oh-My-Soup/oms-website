import type { Snippet } from 'svelte';
import type { TocEntry } from '$lib/types/markdown';
/** Metadata for one repository document. */
export interface DocSource {
	sourcePath: string;
	slug: string;
	title: string;
	excerpt: string;
}
/** Prerendered document content. */
export interface RenderedDoc extends DocSource {
	html: string;
	toc: readonly TocEntry[];
	editUrl: string;
	referenceUrl: string;
}
/** Sidebar manifest group. */
export interface NavGroup {
	label: string;
	collapsed?: boolean;
	items: readonly (string | { slug: string; label: string })[];
}
/** Resolved link displayed in the documentation navigation. */
export interface NavItem {
	slug: string;
	label: string;
	href: string;
	excerpt: string;
}
/** Validated sidebar group. */
export interface ResolvedNavGroup {
	label: string;
	collapsed?: boolean;
	items: readonly NavItem[];
}
/** Complete resolved navigation. */
export type ResolvedNav = readonly ResolvedNavGroup[];
/** Documentation layout props. */
export interface DocsLayoutProps {
	children: Snippet;
	data: { nav: ResolvedNav };
}
/** Sidebar inputs. */
export interface SidebarProps {
	nav: ResolvedNav;
	currentPath: string;
}
/** Document page payload. */
export interface DocPageProps {
	data: RenderedDoc & { prev?: NavItem; next?: NavItem };
}
/** Documentation index inputs. */
export interface DocsIndexProps {
	data: {
		groups: ResolvedNav;
	};
}
/** Table of contents inputs. */
export interface TocProps {
	toc: readonly TocEntry[];
}
/** Changelog page inputs. */
export interface ChangelogProps {
	data: { html: string; toc: readonly TocEntry[]; title: string };
}
/** Cached repository contents, never sent to the browser. */
export interface DocsIndex {
	sources: readonly DocSource[];
	guides: ReadonlyMap<string, string>;
}
