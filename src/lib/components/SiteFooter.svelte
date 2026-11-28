<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { site } from '$lib/site';
</script>

{#if page.url.pathname === '/'}
	<footer class="landing-footer lane" data-pagefind-ignore>
		<p>
			A fork of <a href="https://github.com/can1357/oh-my-pi">Oh My Pi</a>, built on
			<a href="https://github.com/badlogic/pi-mono">Pi</a>.
		</p>
		<a href={site.repoBlob + 'LICENSE'}>MIT license</a>
	</footer>
{:else}
	<footer class="site-footer" data-pagefind-ignore>
		<div class="container footer-grid">
			<section>
				<h2>Project</h2>
				<a href={resolve('/docs/')}>Docs</a><a href={resolve('/changelog/')}>Changelog</a><a href={site.releases}
					>Releases</a
				><a href={site.repoBlob + 'LICENSE'}>License MIT</a>
			</section>
			<section>
				<h2>Community</h2>
				<a href={site.repo}>GitHub</a><a href={site.discord}>Discord</a><a href={site.repoBlob + 'CONTRIBUTING.md'}
					>Contributing</a
				>
			</section>
			<section>
				<h2>Credits</h2>
				<p>
					Fork of <a href="https://github.com/can1357/oh-my-pi">Oh My Pi by @can1357</a>, built on
					<a href="https://github.com/badlogic/pi-mono">Pi by @mariozechner</a>.
				</p>
			</section>
		</div>
	</footer>
{/if}
