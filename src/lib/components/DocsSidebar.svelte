<script lang="ts">
	import type { SidebarProps } from '$lib/types/docs';
	let { nav, currentPath }: SidebarProps = $props();
</script>

<nav class="docs-navigation" aria-label="Documentation" data-pagefind-ignore>
	{#each nav as group (group.label)}
		{#snippet items()}<ul>
				{#each group.items as item (item.slug)}<li>
						<a href={item.href} aria-current={currentPath === item.href ? 'page' : undefined}>{item.label}</a>
					</li>{/each}
			</ul>{/snippet}
		{#if group.collapsed}<details open={group.items.some(item => item.href === currentPath)}>
				<summary>{group.label}</summary>{@render items()}
			</details>{:else}<section>
				<h2>{group.label}</h2>
				{@render items()}
			</section>{/if}
	{/each}
</nav>
