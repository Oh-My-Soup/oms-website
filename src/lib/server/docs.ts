import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkFrontmatter from 'remark-frontmatter';
import { toString } from 'mdast-util-to-string';
import { renderMarkdown } from '$lib/server/markdown';
import { guidesRoot } from '$lib/server/repo';
import { site } from '$lib/site';
import type { DocsIndex, DocSource, RenderedDoc } from '$lib/types/docs';

const parser = unified().use(remarkParse).use(remarkFrontmatter);
let indexPromise: Promise<DocsIndex> | undefined;

const readIndex = async (): Promise<DocsIndex> => {
	const entries = await fs.readdir(guidesRoot, { recursive: true, withFileTypes: true });
	const guides = new Map<string, string>();
	const sources = await Promise.all(
		entries
			.filter(entry => entry.isFile() && entry.name.endsWith('.md'))
			.map(async (entry): Promise<DocSource> => {
				const absolutePath = path.join(entry.parentPath, entry.name);
				const relativePath = path.relative(guidesRoot, absolutePath).split(path.sep).join('/');
				const guide = await fs.readFile(absolutePath, 'utf8');
				const slug = relativePath.slice(0, -3);
				guides.set(slug, guide);

				const tree = parser.parse(guide);
				const heading = tree.children.find(node => node.type === 'heading' && node.depth === 1);
				const paragraph = tree.children.find(node => node.type === 'paragraph');
				const text = paragraph === undefined ? '' : toString(paragraph).replace(/\s+/g, ' ').trim();
				const excerpt = text.length <= 160 ? text : text.slice(0, 157).replace(/\s+\S*$/, '') + '...';
				return {
					// Guides author relative links against the upstream document they summarize.
					sourcePath: 'docs/' + relativePath,
					slug,
					title: heading === undefined ? entry.name.slice(0, -3) : toString(heading),
					excerpt,
				};
			}),
	);
	return { sources: sources.sort((a, b) => a.slug.localeCompare(b.slug)), guides };
};

const getIndex = (): Promise<DocsIndex> => (indexPromise ??= readIndex());

/** List every published guide. */
export const listDocs = async (): Promise<readonly DocSource[]> => (await getIndex()).sources;

/** Render one guide and link its full upstream reference. */
export const loadDoc = async (slug: string): Promise<RenderedDoc | undefined> => {
	const index = await getIndex();
	const source = index.sources.find(doc => doc.slug === slug);
	const guide = index.guides.get(slug);
	if (source === undefined || guide === undefined) return undefined;

	const rendered = await renderMarkdown(guide, { sourcePath: source.sourcePath, headingPrefix: 'guide-' });
	return {
		...source,
		...rendered,
		editUrl: site.repoBlob + 'packages/website/content/guides/' + slug + '.md',
		referenceUrl: site.repoBlob + source.sourcePath,
	};
};
