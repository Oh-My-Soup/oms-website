<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import TocList from '$lib/components/TocList.svelte';
	import { copyCode } from '$lib/actions/copy-code';
	import type { DocPageProps } from '$lib/types/docs';

	let { data }: DocPageProps = $props();
</script>

<Seo title={data.title} description={data.excerpt} path={'/docs/' + data.slug + '/'} />
<div class="doc-page">
	<div class="doc-body" data-pagefind-body>
		<article class="prose doc-guide" use:copyCode={data.html}>
			{@html data.html}
		</article>

		<footer class="doc-footer" data-pagefind-ignore>
			<a href={data.referenceUrl}>Full reference on GitHub</a>
			<a href={data.editUrl}>Edit this guide on GitHub</a>
			<nav class="doc-neighbours" aria-label="Adjacent pages">
				{#if data.prev}
					<a href={data.prev.href}>
						<span>Previous</span>
						{data.prev.label}
					</a>
				{/if}
				{#if data.next}
					<a href={data.next.href}>
						<span>Next</span>
						{data.next.label}
					</a>
				{/if}
			</nav>
		</footer>
	</div>
	<TocList toc={data.toc} />
</div>
