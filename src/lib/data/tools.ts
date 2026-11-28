import type { ToolGroup } from '$lib/types/marketing';
/** Tools grouped as in the project reference. */
export const toolGroups: readonly ToolGroup[] = [
	{
		label: 'Files and search',
		tools: [
			{
				name: 'read',
			},
			{
				name: 'write',
			},
			{
				name: 'edit',
			},
			{
				name: 'ast_edit',
			},
			{
				name: 'ast_grep',
			},
			{
				name: 'grep',
			},
			{
				name: 'glob',
			},
			{
				name: 'find',
			},
		],
	},
	{
		label: 'Runtime',
		tools: [
			{
				name: 'bash',
			},
			{
				name: 'eval',
			},
			{
				name: 'ssh',
				forkOnly: true,
			},
		],
	},
	{
		label: 'Code intelligence',
		tools: [
			{
				name: 'lsp',
			},
			{
				name: 'debug',
			},
			{
				name: 'security_scan',
			},
			{
				name: 'ida',
			},
		],
	},
	{
		label: 'Binaries',
		tools: [
			{
				name: 'disasm',
				forkOnly: true,
			},
			{
				name: 'frida',
				forkOnly: true,
			},
			{
				name: 'objdump',
				forkOnly: true,
			},
		],
	},
	{
		label: 'Coordination',
		tools: [
			{
				name: 'task',
			},
			{
				name: 'wait',
			},
			{
				name: 'todo',
			},
			{
				name: 'ask',
			},
			{
				name: 'new_context',
			},
			{
				name: 'context_notes',
			},
		],
	},
	{
		label: 'Durable state',
		tools: [
			{
				name: 'beads',
				forkOnly: true,
			},
			{
				name: 'notes',
				forkOnly: true,
			},
		],
	},
	{
		label: 'Memory and skills',
		tools: [
			{
				name: 'checkpoint',
			},
			{
				name: 'rewind',
			},
			{
				name: 'retain',
			},
			{
				name: 'recall',
			},
			{
				name: 'reflect',
			},
			{
				name: 'memory_edit',
			},
			{
				name: 'learn',
			},
			{
				name: 'manage_skill',
			},
		],
	},
	{
		label: 'Web and media',
		tools: [
			{
				name: 'web_search',
			},
			{
				name: 'github',
			},
		],
	},
];
/** Number of tools in the catalog, excluding hidden tools. */
export const toolCount = toolGroups.reduce((count, group) => count + group.tools.length, 0);
