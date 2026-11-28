/** One hydrated Pagefind result. */
export interface SearchResult {
	url: string;
	excerpt: string;
	meta: {
		title: string;
	};
}

/** Browser API loaded from the generated search index. */
export interface PagefindModule {
	init(): Promise<void>;
	search(query: string): Promise<{
		results: {
			data(): Promise<SearchResult>;
		}[];
	}>;
}

/** Whether to display the header's search trigger. */
export interface SearchProps {
	showButton: boolean;
}
