<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Search from '$lib/components/Search.svelte';
	import { site } from '$lib/site';

	let menu: HTMLDetailsElement;

	const closeMenu = (): void => {
		if (menu !== undefined) menu.open = false;
	};

	afterNavigate(closeMenu);
</script>

<svelte:window
	onkeydown={event => {
		if (event.key === 'Escape') closeMenu();
	}}
/>

<header class="site-header" data-pagefind-ignore>
	<div class={[page.url.pathname === '/' ? 'lane' : 'container', 'header-inner']}>
		<a class="brand" href={resolve('/')}>
			<img src={asset('/logo.svg')} alt="" width="34" height="28" />
			Oh My Soup
		</a>
		{#snippet links()}
			<a href={resolve('/')} aria-current={page.url.pathname === '/' ? 'page' : undefined}>Home</a>
			<a href={resolve('/docs/')} aria-current={page.url.pathname.startsWith('/docs/') ? 'page' : undefined}>Docs</a>
			<a href={resolve('/changelog/')} aria-current={page.url.pathname === '/changelog/' ? 'page' : undefined}
				>Changelog</a
			>
			<a href={site.repo} rel="noopener">GitHub</a>
			<a href={site.discord} rel="noopener">Discord</a>
		{/snippet}
		<nav class="desktop-nav" aria-label="Main">
			{@render links()}
		</nav>
		<Search showButton={page.url.pathname.startsWith('/docs/')} />
		<details class="mobile-nav" bind:this={menu}>
			<summary>Menu</summary>
			<nav aria-label="Main mobile">{@render links()}</nav>
		</details>
	</div>
</header>
