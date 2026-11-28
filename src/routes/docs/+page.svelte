<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import type { DocsIndexProps } from '$lib/types/docs';

	let { data }: DocsIndexProps = $props();
</script>

<Seo title="Documentation" description="Short, practical guides to the oms CLI, tools, and settings." path="/docs/" />
<div class="docs-index">
	<h1>Documentation</h1>
	<p>
		Pick a topic for a short explanation, why it is useful, and an example. Open the full reference on any guide when
		you need every option.
	</p>
	{#each data.groups as group, index (group.label)}
		<details class="docs-index-group" open={index === 0}>
			<summary>
				{group.label}
				<span>{group.items.length} guides</span>
			</summary>
			<dl>
				{#each group.items as item (item.slug)}
					<div>
						<dt>
							<a href={item.href}>{item.label}</a>
						</dt>
						<dd>{item.excerpt}</dd>
					</div>
				{/each}
			</dl>
		</details>
	{/each}
</div>
