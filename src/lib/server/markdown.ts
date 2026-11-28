import * as fs from 'node:fs';
import * as path from 'node:path';
import rehypeShikiFromHighlighter from '@shikijs/rehype/core';
import type { Element, ElementContent, Root as HastRoot } from 'hast';
import { toString as hastToString } from 'hast-util-to-string';
import type { Blockquote, Paragraph, Root as MdastRoot, Text } from 'mdast';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { createHighlighter, type Highlighter } from 'shiki';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import { guidesRoot } from '$lib/server/repo';
import { site } from '$lib/site';
import type { CollectState, MarkdownOptions, RenderedMarkdown } from '$lib/types/markdown';

const highlighterLangs = [
	'typescript',
	'javascript',
	'json',
	'jsonc',
	'yaml',
	'bash',
	'sql',
	'python',
	'markdown',
	'xml',
	'kdl',
	'handlebars',
	'dotenv',
	'http',
] as const;

const langAlias: Record<string, string> = {
	ts: 'typescript',
	js: 'javascript',
	sh: 'bash',
	md: 'markdown',
	tool_code: 'text',
	tool_outputs: 'text',
};

let highlighterPromise: Promise<Highlighter> | undefined;

const getHighlighter = (): Promise<Highlighter> => {
	highlighterPromise ??= createHighlighter({ themes: ['vesper'], langs: [...highlighterLangs], langAlias });
	return highlighterPromise;
};

const alertKinds: Record<string, string> = {
	NOTE: 'Note',
	TIP: 'Tip',
	IMPORTANT: 'Important',
	WARNING: 'Warning',
	CAUTION: 'Caution',
};

const alertPattern = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\r?\n?/;

const toAlert = (node: Blockquote): void => {
	const first = node.children[0];
	if (first === undefined || first.type !== 'paragraph') return;
	const lead = first.children[0];
	if (lead === undefined || lead.type !== 'text') return;
	const match = alertPattern.exec(lead.value);
	const kind = match?.[1];
	if (match === null || kind === undefined) return;
	const label = alertKinds[kind] ?? kind;
	lead.value = lead.value.slice(match[0].length);
	if (lead.value === '') first.children.shift();
	if (first.children.length === 0) node.children.shift();
	const title: Paragraph = {
		type: 'paragraph',
		children: [{ type: 'text', value: label }],
		data: { hProperties: { className: ['alert-title'] } },
	};
	node.children.unshift(title);
	node.data = {
		...node.data,
		hName: 'aside',
		hProperties: { className: ['alert', `alert-${kind.toLowerCase()}`], role: 'note' },
	};
};

const remarkGithubAlerts = () => (tree: MdastRoot) => {
	visit(tree, 'blockquote', node => {
		toAlert(node);
	});
};

const remarkInertHtml = () => (tree: MdastRoot) => {
	visit(tree, 'html', (node, index, parent) => {
		if (parent === undefined || index === undefined) return;
		const text: Text = { type: 'text', value: node.value, position: node.position };
		parent.children.splice(index, 1, text);
	});
};

const schemePattern = /^[a-z][a-z0-9+.-]*:/i;
const safeSchemes: Record<string, true> = { 'http:': true, 'https:': true, 'mailto:': true };
const docPathPattern = /^docs\/(.+)\.md$/;
const docExistsCache = new Map<string, boolean>();

const docExists = (slug: string): boolean => {
	const cached = docExistsCache.get(slug);
	if (cached !== undefined) return cached;
	const exists = fs.existsSync(path.join(guidesRoot, slug + '.md'));
	docExistsCache.set(slug, exists);
	return exists;
};

/**
 * Rewrites one link target relative to its source file.
 * @param url Link target as authored.
 * @param sourcePath Repo-relative source file path.
 * @returns The site route, GitHub URL, or untouched/neutralized target.
 */
const rewriteUrl = (url: string, sourcePath: string): string => {
	const trimmed = url.trim();
	if (trimmed === '' || trimmed.startsWith('#') || trimmed.startsWith('/')) return url;
	const scheme = schemePattern.exec(trimmed)?.[0].toLowerCase();
	if (scheme !== undefined) return safeSchemes[scheme] === true ? url : '#';
	const hashIndex = trimmed.indexOf('#');
	const target = hashIndex === -1 ? trimmed : trimmed.slice(0, hashIndex);
	const fragment = hashIndex === -1 ? '' : trimmed.slice(hashIndex);
	const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(sourcePath), target));
	if (resolved === '..' || resolved.startsWith('../') || path.posix.isAbsolute(resolved)) return url;
	const slug = docPathPattern.exec(resolved)?.[1];
	if (slug !== undefined && resolved.startsWith('docs/skills/examples/') === false && docExists(slug)) {
		return `/docs/${slug}/${fragment}`;
	}
	const repoPath = resolved === '.' ? '' : resolved;
	return `${site.repoBlob}${repoPath}${fragment}`;
};

const remarkRewriteLinks = (sourcePath: string) => () => (tree: MdastRoot) => {
	visit(tree, node => {
		if (node.type !== 'link' && node.type !== 'definition' && node.type !== 'image') return;
		node.url = rewriteUrl(node.url, sourcePath);
	});
};

const rehypeCollectToc = (state: CollectState) => () => (tree: HastRoot) => {
	visit(tree, 'element', node => {
		if (node.tagName === 'h1') {
			state.title ??= hastToString(node).trim();
			return;
		}
		if (node.tagName !== 'h2' && node.tagName !== 'h3') return;
		const id = node.properties.id;
		if (typeof id !== 'string') return;
		state.toc.push({ depth: node.tagName === 'h2' ? 2 : 3, id, text: hastToString(node).trim() });
	});
};

const rehypeCodeCopy = () => (tree: HastRoot) => {
	visit(tree, 'element', node => {
		if (node.tagName !== 'pre') return;
		const button: Element = {
			type: 'element',
			tagName: 'button',
			properties: {
				className: ['copy'],
				type: 'button',
				ariaLabel: 'Copy code',
				dataPagefindIgnore: '',
			},
			children: [{ type: 'text', value: 'Copy' }],
		};
		const children: ElementContent[] = [button, ...node.children];
		node.children = children;
		return 'skip';
	});
};

/**
 * Renders repository markdown to static HTML with highlighting, rewritten links, and a TOC.
 * @param markdown Markdown source text.
 * @param options Render options; `sourcePath` drives relative link resolution.
 * @returns Rendered HTML, h2/h3 TOC entries, and the first h1 text (file name when absent).
 */
export const renderMarkdown = async (markdown: string, options: MarkdownOptions): Promise<RenderedMarkdown> => {
	const highlighter = await getHighlighter();
	const state: CollectState = { toc: [], title: undefined };
	const file = await unified()
		.use(remarkParse)
		.use(remarkFrontmatter)
		.use(remarkGfm)
		.use(remarkInertHtml)
		.use(remarkGithubAlerts)
		.use(remarkRewriteLinks(options.sourcePath))
		.use(remarkRehype, { allowDangerousHtml: false })
		.use(rehypeSlug, { prefix: options.headingPrefix ?? '' })
		.use(rehypeCollectToc(state))
		.use(() =>
			rehypeShikiFromHighlighter(highlighter, {
				theme: 'vesper',
				defaultLanguage: 'text',
				fallbackLanguage: 'text',
			}),
		)
		.use(rehypeCodeCopy)
		.use(rehypeStringify)
		.process(markdown);
	const fallbackTitle = path.posix.basename(options.sourcePath, '.md');
	return { html: String(file), toc: state.toc, title: state.title ?? fallbackTitle };
};
