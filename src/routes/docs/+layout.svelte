<script lang="ts">
	import { page } from '$app/state';
	import DocsSidebar from '$lib/components/DocsSidebar.svelte';
	import type { DocsLayoutProps } from '$lib/types/docs';
	let { data, children }: DocsLayoutProps = $props();
</script>

<div class="docs-shell container">
	<aside class="docs-sidebar-desktop"><DocsSidebar nav={data.nav} currentPath={page.url.pathname} /></aside>
	<details class="docs-sidebar-mobile" data-pagefind-ignore>
		<summary>Documentation</summary><DocsSidebar nav={data.nav} currentPath={page.url.pathname} />
	</details>
	<div class="docs-main">{@render children()}</div>
</div>
