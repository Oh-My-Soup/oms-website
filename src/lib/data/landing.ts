import { Binary, Bug, FileCheck, GitFork, PanelTop, Replace } from '@lucide/svelte';
import { toolCount } from '$lib/data/tools';
import { site } from '$lib/site';
import type { Fact, Feature, Provider, Surface } from '$lib/types/marketing';

/** Capabilities that set oms apart, each backed by a docs guide. */
export const features: readonly Feature[] = [
	{
		icon: Replace,
		title: 'Rename a symbol',
		body: 'The language server updates its references.',
		slug: 'tools/lsp',
	},
	{
		icon: Bug,
		title: 'Debug a crash',
		body: 'Set a breakpoint in lldb or gdb and inspect the stack frame.',
		slug: 'tools/debug',
	},
	{
		icon: FileCheck,
		title: 'Refuse ambiguous edits',
		body: "Edits target line hashes. If oms can't place a patch, the file stays untouched.",
		slug: 'tools/edit',
	},
	{
		icon: GitFork,
		title: 'Split work across subagents',
		body: 'Choose a model and grant tools for each spawn.',
		slug: 'tools/task',
	},
	{
		icon: PanelTop,
		title: 'Drive a browser',
		body: 'Use WebKit, Chromium, or your own Chrome through the relay.',
		slug: 'tools/browser',
	},
	{
		icon: Binary,
		title: 'Inspect a binary',
		body: 'Query functions in IDA, Ghidra, or Binary Ninja.',
		slug: 'tools/disasm',
	},
];

/** Providers shown by logo; the rest are linked. */
export const providers: readonly Provider[] = [
	{ name: 'Claude', logo: '/providers/claude.svg' },
	{ name: 'OpenAI', logo: '/providers/openai.svg' },
	{ name: 'DeepSeek', logo: '/providers/deepseek.svg' },
	{ name: 'Grok', logo: '/providers/grok.svg' },
];

/** Counts under the hero, each linked to where it can be checked. */
export const facts: readonly Fact[] = [
	{ value: site.providerCount, label: 'model providers', href: '/docs/providers/' },
	{ value: toolCount, label: 'built-in tools', href: '/docs/' },
	{ value: 'MIT', label: 'license', href: site.repoBlob + 'LICENSE' },
];

/** Ways to run oms. */
export const surfaces: readonly Surface[] = [
	{ label: 'Terminal', action: 'Run oms', slug: 'cli-reference' },
	{ label: 'Node SDK', action: 'Embed oms', slug: 'sdk' },
	{ label: 'JSON lines RPC', action: 'Drive oms from another process', slug: 'rpc' },
];
