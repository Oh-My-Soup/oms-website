/** Palette symbol used in the pixel logo grid. */
export type LogoSymbol = 'B' | 'D' | 'R' | 'O' | 'M' | 'Y';

/** Theme color key backing each logo palette symbol. */
export type LogoColorKey =
	| 'welcomeLogoBowl'
	| 'welcomeLogoSpeckle'
	| 'welcomeLogoRim'
	| 'welcomeLogoOh'
	| 'welcomeLogoMy'
	| 'welcomeLogoMyAlt';

/** Subset of a TUI theme file read by the brand scripts. */
export interface ThemeFile {
	/** Named color variables referenced by `colors`. */
	vars?: Record<string, unknown>;
	/** Theme color keys mapped to hex values or variable names. */
	colors: Record<string, unknown>;
}

/** PNG raster target rendered from an SVG. */
export interface PngTarget {
	/** Output file name inside `static/`. */
	file: string;
	/** Output width and height in pixels. */
	size: number;
}
