import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { file, write } from 'bun';

const websiteRoot = fileURLToPath(new URL('..', import.meta.url));
const logoPath = path.join(websiteRoot, 'static/logo.svg');
const templatePath = path.join(websiteRoot, 'src/lib/og-template.svg');
const outputPath = path.join(websiteRoot, 'static/og-image.png');
const PLACEHOLDER = '{{LOGO_PATHS}}';

const readLogoPaths = async (): Promise<string> => {
	const logo = file(logoPath);
	if (!(await logo.exists())) throw new Error(`${logoPath} is missing; run "bun run gen:logo" first`);
	const paths = (await logo.text()).match(/<path [^>]*\/>/g);
	if (paths === null) throw new Error(`${logoPath} contains no <path> elements`);
	return paths.join('');
};

const readTemplate = async (): Promise<string> => {
	const template = await file(templatePath).text();
	if (!template.includes(PLACEHOLDER)) throw new Error(`${templatePath} lacks the ${PLACEHOLDER} placeholder`);
	return template;
};

const svg = (await readTemplate()).replace(PLACEHOLDER, await readLogoPaths());
const png = new Resvg(svg, {
	fitTo: { mode: 'original' },
	font: { loadSystemFonts: true, defaultFontFamily: 'sans-serif' },
})
	.render()
	.asPng();

await write(outputPath, png);
console.log(`Wrote ${outputPath}`);
