import type { InstallTab } from '$lib/types/install';
/** Supported binary installation methods. */
export const installTabs: readonly InstallTab[] = [
	{
		id: 'curl',
		label: 'curl',
		platforms: 'macOS, Linux',
		command: 'curl -fsSL https://oms.best/install | sh',
		note: 'Alpine: run apk add libstdc++ libgcc first.',
	},
	{ id: 'ps1', label: 'PowerShell', platforms: 'Windows', command: 'irm https://oms.best/install.ps1 | iex' },
	{ id: 'brew', label: 'Homebrew', platforms: 'macOS, Linux', command: 'brew install pickpocket/tap/oms' },
	{ id: 'mise', label: 'mise', platforms: 'any', command: 'mise use -g github:Oh-My-Soup/oh-my-soup' },
	{ id: 'nix', label: 'Nix', platforms: 'Linux, macOS', command: 'nix run github:Oh-My-Soup/oh-my-soup' },
];
