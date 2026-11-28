<script lang="ts">
	import { tick } from 'svelte';
	import CopyButton from '$lib/components/CopyButton.svelte';
	import type { InstallTabsProps } from '$lib/types/install';

	let { tabs, id }: InstallTabsProps = $props();

	let selectedIndex = $state(0);
	let buttons: HTMLButtonElement[] = $state([]);

	const current = $derived(tabs[Math.min(selectedIndex, tabs.length - 1)]);

	const tabId = (tabKey: string): string => `${id}-tab-${tabKey}`;
	const panelId = (tabKey: string): string => `${id}-panel-${tabKey}`;

	const select = async (index: number): Promise<void> => {
		selectedIndex = index;
		await tick();
		buttons[index]?.focus();
	};

	const onKeydown = (event: KeyboardEvent): void => {
		const last = tabs.length - 1;
		const keyTargets: Record<string, number> = {
			ArrowRight: selectedIndex === last ? 0 : selectedIndex + 1,
			ArrowLeft: selectedIndex === 0 ? last : selectedIndex - 1,
			Home: 0,
			End: last,
		};
		const target = keyTargets[event.key];
		if (target === undefined) return;
		event.preventDefault();
		void select(target);
	};
</script>

<div class="install">
	<div class="tablist" role="tablist" aria-label="Install method">
		{#each tabs as tab, index (tab.id)}
			<button
				bind:this={buttons[index]}
				type="button"
				role="tab"
				id={tabId(tab.id)}
				aria-selected={index === selectedIndex}
				aria-controls={panelId(tab.id)}
				tabindex={index === selectedIndex ? 0 : -1}
				onclick={() => select(index)}
				onkeydown={onKeydown}
			>
				{tab.label}
			</button>
		{/each}
	</div>
	{#if current}
		<div class="panel" role="tabpanel" id={panelId(current.id)} aria-labelledby={tabId(current.id)}>
			<div class="command">
				<code><span class="prompt" aria-hidden="true">$</span>{current.command}</code>
				<CopyButton text={current.command} label={`Copy ${current.label} install command`} />
			</div>
			<p class="meta">
				<span>{current.platforms}</span>
				{#if current.note}
					<span>{current.note}</span>
				{/if}
			</p>
		</div>
	{/if}
</div>

<style>
	.tablist {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}
	[role='tab'] {
		font: inherit;
		font-size: var(--text-sm);
		color: var(--fg-muted);
		background: transparent;
		border: 0;
		border-radius: 0;
		border-bottom: 1px solid transparent;
		padding: 0.5rem 0.75rem;
		cursor: pointer;
	}
	[role='tab']:hover {
		color: var(--fg);
	}
	[role='tab'][aria-selected='true'] {
		color: var(--accent);
		border-bottom-color: var(--accent);
	}
	[role='tab']:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: -2px;
	}
	.command {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1rem 1.25rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--surface);
	}
	code {
		flex: 1;
		min-width: 0;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
		font-family: var(--font-mono);
		font-size: 0.9375rem;
		color: var(--fg);
	}
	.prompt {
		color: var(--fg-dim);
		margin-right: 0.6em;
		user-select: none;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		margin: 0.9rem 0 0;
		font-size: var(--text-xs);
		color: var(--fg-muted);
	}

	@media (max-width: 720px) {
		.tablist {
			gap: 0.25rem;
		}
		[role='tab'] {
			padding-inline: 0.5rem;
		}
	}
</style>
