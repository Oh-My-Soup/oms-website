<script lang="ts">
	import type { TocProps } from '$lib/types/docs';
	let { toc }: TocProps = $props();
	let active = $state('');
	$effect(() => {
		if (typeof window === 'undefined') return;
		const observer = new IntersectionObserver(
			entries => {
				for (const entry of entries) if (entry.isIntersecting) active = entry.target.id;
			},
			{ rootMargin: '-90px 0px -60% 0px', threshold: 0 },
		);
		for (const entry of toc) {
			const heading = document.getElementById(entry.id);
			if (heading !== null) observer.observe(heading);
		}
		return () => observer.disconnect();
	});
</script>

{#if toc.length > 0}<nav class="toc" aria-label="On this page" data-pagefind-ignore>
		<h2>On this page</h2>
		<ul>
			{#each toc as entry (entry.id)}<li class={{ nested: entry.depth === 3 }}>
					<a href={'#' + encodeURIComponent(entry.id)} aria-current={active === entry.id ? 'location' : undefined}
						>{entry.text}</a
					>
				</li>{/each}
		</ul>
	</nav>{/if}
