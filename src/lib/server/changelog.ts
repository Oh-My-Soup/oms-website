import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { repoRoot } from '$lib/server/repo';
import { renderMarkdown } from '$lib/server/markdown';
/** Render the changelog committed in this repository. */
export const loadChangelog = async () => {
	const sourcePath = 'CHANGELOG.md';
	const rendered = await renderMarkdown(await fs.readFile(path.join(repoRoot, sourcePath), 'utf8'), { sourcePath });

	return {
		...rendered,
		toc: rendered.toc.filter(entry => entry.depth === 2),
	};
};
