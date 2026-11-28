<script lang="ts">
	import { tick } from 'svelte';
	import { asset } from '$app/paths';
	import { goto } from '$app/navigation';
	import type { PagefindModule, SearchProps, SearchResult } from '$lib/types/pagefind';

	let { showButton }: SearchProps = $props();

	let dialog: HTMLDialogElement;
	let input: HTMLInputElement;
	let query = $state('');
	let results = $state.raw<readonly SearchResult[]>([]);
	let selected = $state(0);
	let loading = $state(false);
	let failure = $state('');
	let pagefind: PagefindModule | undefined;
	let indexPromise: Promise<PagefindModule> | undefined;
	let request = 0;

	const isPagefind = (value: unknown): value is PagefindModule =>
		typeof value === 'object' &&
		value !== null &&
		'init' in value &&
		typeof value.init === 'function' &&
		'search' in value &&
		typeof value.search === 'function';

	const loadIndex = async (): Promise<PagefindModule> => {
		if (pagefind !== undefined) return pagefind;
		const url = asset('/pagefind/pagefind.js');
		const module: unknown = await import(/* @vite-ignore */ url);
		if (isPagefind(module) === false) throw new Error('Invalid Pagefind module');
		await module.init();
		pagefind = module;
		return module;
	};

	const search = async (): Promise<void> => {
		const current = ++request;
		const term = query.trim();
		selected = 0;
		results = [];
		failure = '';
		if (term === '') {
			loading = false;
			return;
		}

		loading = true;
		try {
			indexPromise ??= loadIndex();
			const index = await indexPromise;
			const response = await index.search(term);
			const matches = await Promise.all(response.results.slice(0, 8).map(result => result.data()));
			if (current !== request) return;
			results = matches;
		} catch {
			if (current !== request) return;
			results = [];
			indexPromise = undefined;
			failure = 'Search index is built with bun run build; run bun run preview to use it.';
		} finally {
			if (current === request) loading = false;
		}
	};

	const onInput = (event: Event): void => {
		const target = event.currentTarget;
		if (target instanceof HTMLInputElement === false) return;

		query = target.value;
		void search();
	};

	const open = async (): Promise<void> => {
		if (dialog.open === false) dialog.showModal();
		await tick();
		input.focus();
		try {
			indexPromise ??= loadIndex();
			await indexPromise;
		} catch {
			indexPromise = undefined;
			failure = 'Search index is built with bun run build; run bun run preview to use it.';
		}
	};

	const close = (): void => {
		dialog.close();
	};

	const navigate = async (result: SearchResult): Promise<void> => {
		close();
		await goto(result.url);
	};

	const onInputKey = (event: KeyboardEvent): void => {
		if (results.length === 0) return;
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			selected = (selected + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
			document.getElementById(`search-result-${selected}`)?.scrollIntoView({ block: 'nearest' });
		}
		if (event.key === 'Enter') {
			const result = results[selected];
			if (result === undefined) return;
			event.preventDefault();
			void navigate(result);
		}
	};

	$effect(() => {
		if (typeof window === 'undefined') return;
		const onKey = (event: KeyboardEvent): void => {
			if (event.key === 'Escape' && dialog.open) {
				event.preventDefault();
				close();
				return;
			}

			const target = event.target;
			const editing =
				target instanceof HTMLElement &&
				(target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
			const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
			const slash =
				event.key === '/' &&
				editing === false &&
				event.ctrlKey === false &&
				event.metaKey === false &&
				event.altKey === false;
			if (shortcut === false && slash === false) return;
			event.preventDefault();
			void open();
		};

		window.addEventListener('keydown', onKey);
		return () => {
			window.removeEventListener('keydown', onKey);
			request++;
		};
	});
</script>

{#if showButton}
	<button class="search-trigger" type="button" onclick={open} aria-label="Search docs">
		Search <kbd>Ctrl K</kbd>
	</button>
{/if}

<dialog bind:this={dialog} aria-labelledby="search-heading" data-pagefind-ignore>
	<div class="search-heading">
		<h2 id="search-heading">Search docs</h2>
		<button type="button" onclick={close} aria-label="Close search">Esc</button>
	</div>
	<input
		bind:this={input}
		value={query}
		type="search"
		role="combobox"
		aria-label="Search docs"
		placeholder="Search docs"
		aria-autocomplete="list"
		aria-expanded={results.length > 0}
		aria-controls="search-results"
		aria-activedescendant={results.length > 0 ? `search-result-${selected}` : undefined}
		oninput={onInput}
		onkeydown={onInputKey}
	/>
	<div class="search-status" role="status">
		{#if failure}
			<p>{failure}</p>
		{:else if loading}
			<p>Searching...</p>
		{:else if query.trim() === ''}
			<p>Type to search the docs.</p>
		{:else if results.length === 0}
			<p>No results for "{query}".</p>
		{/if}
	</div>
	<ul id="search-results" role="listbox" aria-label="Search results">
		{#each results as result, index (result.url)}
			<li id={`search-result-${index}`} role="option" aria-selected={selected === index}>
				<a href={result.url} onclick={close}>
					<strong>{result.meta.title}</strong>
					<span>{@html result.excerpt}</span>
				</a>
			</li>
		{/each}
	</ul>
</dialog>

<style>
	.search-trigger {
		font-size: var(--text-sm);
		white-space: nowrap;
	}

	kbd {
		margin-left: 1rem;
		color: var(--fg-muted);
		font-size: var(--text-xs);
	}

	dialog {
		width: min(680px, calc(100vw - 2rem));
		max-height: min(720px, 85dvh);
		padding: 1.5rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--fg);
		margin-top: 10dvh;
	}

	dialog::backdrop {
		background: rgb(0 0 0 / 65%);
	}

	.search-heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1rem;
	}

	h2 {
		font-size: var(--text-lg);
		margin: 0;
	}

	input {
		width: 100%;
		padding: 0.75rem;
		background: var(--bg);
		color: var(--fg);
		border: 1px solid var(--border);
		border-radius: var(--radius);
	}

	.search-status p {
		font-size: var(--text-sm);
		margin: 1rem 0 0;
	}

	ul {
		list-style: none;
		padding: 0;
		margin: 1rem 0 0;
	}

	li + li {
		border-top: 1px solid var(--border);
	}

	a {
		display: block;
		padding: 1rem 0.75rem;
		color: var(--fg);
		text-decoration: none;
	}

	li[aria-selected='true'] a {
		background: var(--surface-2);
	}

	strong,
	span {
		display: block;
	}

	span {
		font-size: var(--text-sm);
		color: var(--fg-muted);
		margin-top: 0.4rem;
	}

	span :global(mark) {
		background: transparent;
		color: var(--accent);
	}

	@media (max-width: 720px) {
		kbd {
			display: none;
		}

		dialog {
			padding: 1rem;
		}
	}
</style>
