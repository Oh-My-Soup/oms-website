# Changelog

## [Unreleased]

### Added

- Added the Oh My Soup website with a landing page, searchable docs for every page under `docs/`, the changelog, and `/install` and `/install.ps1` redirects to the install scripts.
- Added a prominent **Slash commands** entry under **Start here**, with an initially expanded command reference and heading navigation using the existing searchable docs pipeline.
- Added a subtle pixel-pattern background and one-time entrance animations to the landing page, respecting reduced-motion preferences.
- Added a gentle paper-plane loop that stays within the homepage viewport, with a stationary reduced-motion version.
- Added a folding-paper ending and a brief paper-piece burst to the plane loop.

### Changed

- Replaced long documentation pages with short guides, usefulness explanations, and practical examples; full references remain expandable.
- Reduced the landing page to a single-screen introduction with installation and a docs link, removing the long sections and separator bands.
- Made documentation code examples more compact, with Copy beside the code instead of in a separate row.
- Scaled the homepage to wide screens and extended the soup-bowl, steam, and pixel background across the full viewport.
- Narrowed the homepage content to 50% on desktop and replaced the terminal demo with a soup can and slowly orbiting model-provider icons.
- Kept terminal installation visible with compact method tabs, a slimmer command row, and notes beneath it.
- Moved decorative steam lower and reduced its movement, with reduced-motion preferences respected.
- Removed branding from the decorative soup can and added more gently floating background shapes.
- Added breathing room around installation controls and aligned them with the headline.
- Added a defined navigation bar with active-page styling and a mobile menu that closes after navigation.
- Replaced flat background shapes with shaded, slowly spinning cubes and crystals.
- Lightened homepage typography and navigation, replaced filled active tabs with underlines, and removed decorative steam.
- Rebuilt the landing page around a captioned screenshot of oms starting in Windows Terminal, placed beside the headline, install commands, and links to the latest release and the docs.
- Widened the landing page to a shared lane up to 1768px with real side margins, so the hero, tools, providers, and platform sections use wide screens.
- Replaced the version pill, boxed stats band, and tool cards with a linked line of facts, a two-column tool list with labeled Lucide icons, an unboxed provider row, and ruled platform links.
- Replaced the decorative glows, dotted grid, and entrance animation with a static pixel sunrise above the footer, the page's only illustration.
- Made the site header opaque and raised muted text contrast to `#b8aa93`.
- Fixed the install command size so it no longer scales with the viewport.
- Docs pages show the guide only, with a footer link to the full reference on GitHub; `/changelog/` renders this repository's changelog.
- Pointed repository, release, mise, Nix, and install-script links at `Oh-My-Soup/oh-my-soup`.

### Removed

- Removed the "9 release binaries" count; the latest release ships three executables.

### Fixed

- Prevented headline selection from cutting off letters between lines.
- Fixed the paper plane's motion path resolving against its own SVG instead of the viewport.
