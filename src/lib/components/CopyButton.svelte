<script lang="ts">
	import { onMount } from 'svelte';
	import type { CopyButtonProps, CopyState } from '$lib/types/copy-button';

	let { text, label = 'Copy' }: CopyButtonProps = $props();

	let available = $state(false);
	let status = $state<CopyState>('idle');
	let timer: number | undefined;

	onMount(() => {
		available = window.isSecureContext === true && navigator.clipboard !== undefined;
		return () => {
			if (timer !== undefined) window.clearTimeout(timer);
		};
	});

	const showStatus = (next: CopyState): void => {
		status = next;
		if (timer !== undefined) window.clearTimeout(timer);
		timer = window.setTimeout(() => {
			status = 'idle';
			timer = undefined;
		}, 1500);
	};

	const copy = async (): Promise<void> => {
		try {
			await navigator.clipboard.writeText(text);
			showStatus('copied');
		} catch {
			showStatus('failed');
		}
	};

	const caption = $derived(status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : 'Copy');
</script>

<button
	type="button"
	class={['copy', { failed: status === 'failed' }]}
	disabled={!available}
	title={available ? undefined : 'Copy needs HTTPS'}
	aria-label={status === 'idle' ? label : caption}
	onclick={copy}
>
	{caption}
</button>
<span class="visually-hidden" role="status">{status === 'idle' ? '' : caption}</span>

<style>
	.copy {
		flex: none;
		font: inherit;
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		color: var(--fg-muted);
		background: transparent;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 0.3rem 0.7rem;
		cursor: pointer;
	}
	.copy:hover:not(:disabled) {
		color: var(--fg);
		background: var(--surface-2);
	}
	.copy:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.copy:disabled {
		cursor: not-allowed;
		color: var(--fg-dim);
	}
	.failed {
		color: var(--tomato);
	}
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0 0 0 0);
		white-space: nowrap;
	}
</style>
