import * as path from 'node:path';
/** Absolute repository path when Vite runs in the repository root. */
export const repoRoot = process.cwd();
/** Published guides; slugs mirror the upstream `docs/` paths they summarize. */
export const guidesRoot = path.join(repoRoot, 'content/guides');
