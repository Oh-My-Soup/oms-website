import type { LucideIcon } from '@lucide/svelte';
/** Tool catalog grouping. */
export interface ToolGroup {
	label: string;
	tools: readonly {
		name: string;
		forkOnly?: boolean;
	}[];
}
/** One capability on the landing page, linked to its guide. */
export interface Feature {
	icon: LucideIcon;
	title: string;
	body: string;
	slug: string;
}
/** A model provider shown by logo on the landing page. */
export interface Provider {
	name: string;
	logo: string;
}
/** One checkable fact on the landing page and where it comes from. */
export interface Fact {
	value: string | number;
	label: string;
	href: string;
}
/** One way to run oms, linked to its guide. */
export interface Surface {
	label: string;
	action: string;
	slug: string;
}
