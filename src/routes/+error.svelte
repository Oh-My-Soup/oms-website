<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<svelte:head><title>{page.status === 404 ? 'Page not found' : 'Something broke'} | Oh My Soup</title></svelte:head>
<div class="container error-page">
	<h1>{page.status === 404 ? 'Page not found' : 'Something broke'}</h1>
	<p>{page.error?.message}</p>
	<p>Check the URL or start from the docs index.</p>
	<a href={resolve('/docs/')}>Read the docs</a>
</div>
