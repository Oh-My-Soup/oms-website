<script lang="ts">
	import { site } from '$lib/site';
	import type { SeoProps } from '$lib/types/seo';
	let { title, description, path }: SeoProps = $props();
	const pageTitle = $derived(
		path === '/' ? 'Oh My Soup: a coding agent with the IDE wired in' : title + ' | ' + site.name,
	);
	const structuredData = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: site.name,
		applicationCategory: 'DeveloperApplication',
		operatingSystem: 'macOS, Linux, Windows',
		license: site.repoBlob + 'LICENSE',
		codeRepository: site.repo,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
	}).replaceAll('<', '\\u003c');
	const jsonLd = '<script type="application/ld+json">' + structuredData + '<' + '/script>';
</script>

<svelte:head>
	<title>{pageTitle}</title><meta name="description" content={description} /><link
		rel="canonical"
		href={site.url + path}
	/>
	<meta property="og:type" content="website" /><meta property="og:title" content={pageTitle} /><meta
		property="og:description"
		content={description}
	/><meta property="og:url" content={site.url + path} /><meta
		property="og:image"
		content={site.url + '/og-image.png'}
	/><meta property="og:site_name" content={site.name} />
	<meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={pageTitle} /><meta
		name="twitter:description"
		content={description}
	/><meta name="twitter:image" content={site.url + '/og-image.png'} />
	{#if path === '/'}{@html jsonLd}{/if}
</svelte:head>
