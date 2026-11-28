/** One supported installation method. */
export interface InstallTab {
	id: string;
	label: string;
	platforms: string;
	command: string;
	note?: string;
}
/** Installation tabs with a page-unique identifier. */
export interface InstallTabsProps {
	tabs: readonly InstallTab[];
	id: string;
}
