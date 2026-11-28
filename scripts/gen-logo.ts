import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { file, write } from 'bun';
import type { LogoColorKey, LogoSymbol, PngTarget, ThemeFile } from '../src/lib/types/brand';

const websiteRoot = fileURLToPath(new URL('..', import.meta.url));
const repoRoot = path.resolve(websiteRoot, '../..');
const staticDir = path.join(websiteRoot, 'static');
const gridSource = path.join(repoRoot, 'packages/tui/src/prompt/pixel-logo.ts');
const themeSource = path.join(repoRoot, 'packages/tui/src/theme/defaults/soup.json');

const GRID_ROWS = 20;
const GRID_WIDTH = 24;

const PALETTE_KEYS: Readonly<Record<LogoSymbol, LogoColorKey>> = {
	B: 'welcomeLogoBowl',
	D: 'welcomeLogoSpeckle',
	R: 'welcomeLogoRim',
	O: 'welcomeLogoOh',
	M: 'welcomeLogoMy',
	Y: 'welcomeLogoMyAlt',
};

const SYMBOLS = Object.keys(PALETTE_KEYS) as LogoSymbol[];

const PNG_TARGETS: readonly PngTarget[] = [
	{ file: 'favicon.png', size: 64 },
	{ file: 'apple-touch-icon.png', size: 180 },
];

const isLogoSymbol = (value: string): value is LogoSymbol => SYMBOLS.some(symbol => symbol === value);

const readGrid = async (): Promise<readonly string[]> => {
	const source = await file(gridSource).text();
	const rows = [...source.matchAll(/"([.BDROMY]{24})",/g)].map(match => match[1] ?? '');
	if (rows.length < GRID_ROWS) throw new Error(`pixel-logo GRID: expected ${GRID_ROWS} rows, found ${rows.length}`);
	const grid = rows.slice(0, GRID_ROWS);
	for (const row of grid) {
		if (row.length !== GRID_WIDTH) throw new Error(`pixel-logo GRID: row "${row}" is not ${GRID_WIDTH} wide`);
	}
	return grid;
};

const resolveColor = (theme: ThemeFile, key: string, seen: ReadonlySet<string> = new Set()): string => {
	const raw = theme.colors[key] ?? theme.vars?.[key];
	if (typeof raw !== 'string') throw new Error(`soup.json: missing color "${key}"`);
	if (/^#[0-9a-f]{6}$/i.test(raw)) return raw.toLowerCase();
	if (seen.has(raw)) throw new Error(`soup.json: circular color reference "${raw}"`);
	const value = theme.vars?.[raw];
	if (typeof value !== 'string') throw new Error(`soup.json: color "${key}" references unknown var "${raw}"`);
	return resolveColor({ ...theme, colors: { [raw]: value } }, raw, new Set([...seen, raw]));
};

const readPalette = async (): Promise<Readonly<Record<LogoSymbol, string>>> => {
	const theme = (await file(themeSource).json()) as ThemeFile;
	if (typeof theme.colors !== 'object' || theme.colors === null) throw new Error('soup.json: missing colors map');
	return {
		B: resolveColor(theme, PALETTE_KEYS.B),
		D: resolveColor(theme, PALETTE_KEYS.D),
		R: resolveColor(theme, PALETTE_KEYS.R),
		O: resolveColor(theme, PALETTE_KEYS.O),
		M: resolveColor(theme, PALETTE_KEYS.M),
		Y: resolveColor(theme, PALETTE_KEYS.Y),
	};
};

const buildPaths = (grid: readonly string[]): Readonly<Record<LogoSymbol, string>> => {
	const paths: Record<LogoSymbol, string> = { B: '', D: '', R: '', O: '', M: '', Y: '' };
	for (const [y, line] of grid.entries()) {
		let x = 0;
		while (x < line.length) {
			const symbol = line[x] ?? '.';
			if (!isLogoSymbol(symbol)) {
				x++;
				continue;
			}
			const start = x++;
			while (line[x] === symbol) x++;
			const width = x - start;
			paths[symbol] += `M${start} ${y}h${width}v1h-${width}z`;
		}
	}
	return paths;
};

const buildSvg = (
	viewBox: string,
	paths: Readonly<Record<LogoSymbol, string>>,
	palette: Readonly<Record<LogoSymbol, string>>,
): string => {
	const body = SYMBOLS.filter(symbol => paths[symbol] !== '')
		.map(symbol => `\t<path fill="${palette[symbol]}" d="${paths[symbol]}"/>`)
		.join('\n');
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" shape-rendering="crispEdges">\n${body}\n</svg>\n`;
};

const renderPng = (svg: string, size: number): Uint8Array =>
	new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();

const grid = await readGrid();
const palette = await readPalette();
const paths = buildPaths(grid);
const logoSvg = buildSvg(`0 0 ${GRID_WIDTH} ${GRID_ROWS}`, paths, palette);
const faviconSvg = buildSvg('-2 -2 28 24', paths, palette);

await write(path.join(staticDir, 'logo.svg'), logoSvg);
await write(path.join(staticDir, 'favicon.svg'), faviconSvg);
for (const target of PNG_TARGETS) {
	await write(path.join(staticDir, target.file), renderPng(faviconSvg, target.size));
}

console.log(`Wrote logo.svg, favicon.svg, ${PNG_TARGETS.map(target => target.file).join(', ')} to ${staticDir}`);
