/** One heading entry collected for the on-page table of contents. */
export interface TocEntry {
	depth: 2 | 3;
	id: string;
	text: string;
}

/** Options for rendering one markdown file. */
export interface MarkdownOptions {
	/** Repo-relative path of the source file, e.g. "docs/tools/bash.md". */
	sourcePath: string;
	/** Prefix guide heading IDs without changing existing reference anchors. */
	headingPrefix?: string;
}

/** HTML output plus metadata extracted while rendering. */
export interface RenderedMarkdown {
	html: string;
	toc: readonly TocEntry[];
	title: string;
}

/** Mutable collector filled by the TOC rehype plugin during one render. */
export interface CollectState {
	toc: TocEntry[];
	title: string | undefined;
}
