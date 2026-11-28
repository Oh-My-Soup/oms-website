<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import Seo from '$lib/components/Seo.svelte';
	import InstallTabs from '$lib/components/InstallTabs.svelte';
	import Sunrise from '$lib/components/Sunrise.svelte';
	import { installTabs } from '$lib/data/install';
	import { facts, features, providers, surfaces } from '$lib/data/landing';
	import { site } from '$lib/site';

	const docsHref = (slug: string): string => resolve('/docs/') + slug + '/';
</script>

<Seo title={site.name} description={site.tagline} path="/" />

<section class="hero">
	<div class="lane hero-grid">
		<h1>A coding agent with the IDE wired in.</h1>
		<figure class="shot">
			<img
				src={asset('/oms-startup.png')}
				alt="The oms startup screen in Windows Terminal: the pixel soup bowl, the oms wordmark, a tip, and the prompt with model, folder, and git branch."
				width="2021"
				height="1008"
			/>
			<figcaption>
				<a href={asset('/oms-startup.png')}>View full-size screenshot</a>
			</figcaption>
		</figure>
		<div class="hero-body">
			<p class="lede">Rename symbols through LSP. Step through a crash with lldb or gdb.</p>
			<div id="install">
				<InstallTabs tabs={installTabs} id="hero-install" />
			</div>
			<p class="hero-links">
				<a href={site.latestRelease}>Download the latest release</a>
				<a href={resolve('/docs/')}>Read the docs</a>
			</p>
		</div>
	</div>
</section>

<section class="facts" aria-label="Facts">
	<p class="lane">
		{#each facts as fact (fact.label)}
			<a href={fact.href}><strong>{fact.value}</strong> {fact.label}.</a>
		{/each}
	</p>
</section>

<section class="section">
	<div class="lane">
		<h2>What oms hands to the model</h2>
		<ul class="tools">
			{#each features as feature (feature.slug)}
				<li>
					<feature.icon class="tool-icon" size={20} strokeWidth={1.75} aria-hidden="true" />
					<div>
						<a href={docsHref(feature.slug)}>{feature.title}</a>
						<p>{feature.body}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="section">
	<div class="lane split split-providers">
		<div>
			<h2>Pick a model with <code>/model</code></h2>
			<p>Compare prices and context windows. Local models and custom endpoints appear in the same list.</p>
			<a href={docsHref('models')}>Set up a model</a>
		</div>
		<div>
			<ul class="providers">
				{#each providers as provider (provider.name)}
					<li>
						<img src={asset(provider.logo)} alt="" width="24" height="24" />
						{provider.name}
					</li>
				{/each}
			</ul>
			<a href={docsHref('providers')}>Browse all {site.providerCount} providers</a>
		</div>
	</div>
</section>

<section class="section">
	<div class="lane split split-surfaces">
		<div>
			<h2>One binary per platform</h2>
			<p>Runs on macOS, Linux, and Windows. No WSL. The Rust core searches and walks files in-process.</p>
		</div>
		<ul class="surfaces">
			{#each surfaces as surface (surface.slug)}
				<li>
					<span>{surface.label}</span>
					<a href={docsHref(surface.slug)}>{surface.action}</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="closing">
	<div class="lane closing-grid">
		<div class="closing-copy">
			<h2>Open a terminal and try it.</h2>
			<pre><code>oms</code></pre>
			<p>Type <code>/help</code> for commands.</p>
			<p class="hero-links">
				<a href="#install">Install oms</a>
				<a href={site.discord} rel="noopener">Ask on Discord</a>
			</p>
		</div>
		<Sunrise />
	</div>
</section>
