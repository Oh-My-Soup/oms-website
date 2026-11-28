<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import TocList from '$lib/components/TocList.svelte';
	import { copyCode } from '$lib/actions/copy-code';
	import { site } from '$lib/site';
	import type { ChangelogProps } from '$lib/types/docs';
	let { data }: ChangelogProps = $props();
</script>

<Seo title="Changelog" description="Release history for the Oh My Soup website." path="/changelog/" />
<div class="container changelog-page">
	<h1>Changelog</h1>
	<p>Website changes, newest first.</p>
	<div class="doc-page">
		<div class="doc-body">
			<article class="prose changelog-prose" data-pagefind-body use:copyCode={data.html}>{@html data.html}</article>
			<p><a href={site.repoBlob + 'packages/coding-agent/CHANGELOG.md'}>Coding agent changelog on GitHub</a></p>
		</div>
		<TocList toc={data.toc} />
	</div>
</div>
