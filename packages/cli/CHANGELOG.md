# @waldjs/cli

## 0.15.0

### Minor Changes

- 21a73f2: Support drafts and scheduled publishing for Markdown collections. Development previews include all entries; production builds exclude `draft: true` and future `publishDate` entries from collections, individual lookups, translations and generated routes. Low-level readers support `production: true` for RSS and other build scripts. Publication dates are evaluated at build time without caching visibility decisions.

  Remove stale generated route pages on rebuild so previously published content does not remain accessible after becoming a draft or being scheduled for later.

- c41dc84: Extend `wald format` to format HTML, CSS, JavaScript and TypeScript files as well as `.wald` components. Format JS/TS frontmatter, executable scripts, JSON data scripts and CSS blocks inside components using Prettier, preserving whitespace-sensitive HTML and multiline string values. Add the asynchronous `formatFile(source, filename, options)` API while preserving the synchronous template-only `format()` API. Keep `--check` non-writing and skip generated output directories.

### Patch Changes

- 37100f7: Wrap long Wald HTML tags and inline groups instead of collapsing them onto oversized lines. Use one attribute per line when a tag exceeds the preferred width, preserve quoted/expression values and inline adjacency, and support a `printWidth` option (default 80).
- Updated dependencies [21a73f2]
- Updated dependencies [c41dc84]
- Updated dependencies [37100f7]
  - @waldjs/content@0.4.0
  - @waldjs/compiler@0.6.0

## 0.14.1

### Patch Changes

- Escape image URLs in generated HTML and reject route outputs outside the build directory.
- Upgrade vulnerable Vite, esbuild and sharp dependencies. Requires Node.js >=20.9.0; custom Vite resolution conditions should follow the Vite 6 migration guide.
- Updated dependencies:
  - @waldjs/compiler@0.5.1
  - @waldjs/content@0.3.1

## 0.14.0

### Minor Changes

- 1691e22: **Faster `wald build`.** When a project needs nothing Vite-specific (no `vite` options other than `ssr.external`, no `import.meta.env` / `import.meta.glob` / `?raw` / `?url` in `src/`), the SSR pages and canopy islands are bundled with esbuild directly and Vite is not loaded at all; `wald.config.ts` is loaded with esbuild too. Output is the same (verified byte-for-byte on the WaldJS site, apart from canopy asset hashes). Anything else, or any esbuild failure, uses the Vite pipeline as before; force it with `WALD_SSR_BUNDLER=vite`. On a 50-post blog a build goes from ~0.80 s to ~0.53 s.

## 0.13.1

### Patch Changes

- bd31a9a: Faster CLI startup: commands are loaded on demand and TypeScript (needed only by `wald check` and `wald build --check`) is no longer imported by every command, saving ~300 ms per `wald build`.
- b1a6205: sharp is now loaded only when an image is actually optimized. It used to load whenever `@waldjs/cli` was imported, which every `wald.config.ts` does for `defineConfig`.
- 46b324f: `wald build` bundles the canopy (browser) client and the SSR pages at the same time instead of one after the other, and no longer computes gzip sizes it only printed.
- Updated dependencies [fb9cbe0]
  - @waldjs/content@0.3.0

## 0.13.0

### Minor Changes

- 2c09353: `wald grow` no longer crashes when port 7233 is already taken (for example by another project's dev server): it moves on to the next free port and says so. Pass `--port <n>` to pick a port explicitly. Render errors in the terminal now show the actual message, file and code frame instead of `[object Object]`.

### Patch Changes

- b0c0f4b: `wald check` now types dynamic route params as strings: in `src/pages/blog/[slug].wald`, `$$props.slug` is a `string` instead of `unknown`, so the documented `getEntry(collection, $$props.slug)` pattern type-checks without casts. The compiler gains a `routeParams` transform option for this; files with their own `type Props` are unchanged.
- Updated dependencies [4f85c7d]
- Updated dependencies [b0c0f4b]
  - @waldjs/compiler@0.5.0

## 0.12.1

### Patch Changes

- efcee5d: Improve npm package metadata: clearer descriptions, keywords, and `homepage` / `bugs` links, so the packages are easier to find on npm.
- Updated dependencies [efcee5d]
  - @waldjs/compiler@0.4.1
  - @waldjs/runtime@0.1.1
  - @waldjs/content@0.2.1
  - @waldjs/canopy@0.2.1

## 0.12.0

### Minor Changes

- a3487a7: **`wald build` now adds a generator meta tag to your pages.** Every built page that doesn't already declare a `<meta name="generator">` gets `<meta name="generator" content="WaldJS v<version>">`, so sites built with WaldJS can be recognised. A generator tag in your own layout always takes precedence. Don't want it? Opt out in `wald.config.ts`:

  ```ts
  export default defineConfig({ generator: false });
  ```

## 0.11.0

### Minor Changes

- 1cf2d6c: Add `Wald.generator`: every compiled `.wald` module now has a built-in `Wald` object whose `generator` is `"WaldJS v<cli version>"`, and the `wald plant` starter layout emits `<meta name="generator" content={Wald.generator} />`. `wald --version` now reports the real CLI version instead of a hardcoded `0.1.0`.

### Patch Changes

- Updated dependencies [1cf2d6c]
  - @waldjs/compiler@0.4.0

## 0.10.0

### Minor Changes

- 605374c: Content collections can now hold per-locale subdirectories (`content/blog/nl/`, `content/blog/en/`). `getCollection` and `getEntry` accept `{ locale }`, entries expose `locale`, and the new `getTranslations(collection, slug)` returns an entry's translations keyed by locale. Collections without locale directories are unchanged.

### Patch Changes

- Updated dependencies [605374c]
  - @waldjs/content@0.2.0

## 0.9.0

### Minor Changes

- a5e65ec: Add a built-in, idempotent formatter for `.wald` files. Use the exported `format()` compiler API or run `wald format`; `wald format --check` verifies formatting without writing and returns a failing exit status for CI.

### Patch Changes

- 0c8a5f0: Fix `wald grow` to serve `public/` directory files (e.g. `robots.txt`, `favicon.ico`) only at their `config.base`-prefixed URL — previously, a non-default `base` still made these files reachable unprefixed as well, because Vite's own dev-server middleware serves `publicDir` files regardless of `base`.
- Updated dependencies [a5e65ec]
  - @waldjs/compiler@0.3.0

## 0.8.0

### Minor Changes

- 0d040e4: Add `oesterAdapter()`, which builds to `.oester/output/` with the `manifest.json` the Oester hosting platform reads, so a WaldJS site deploys to Oester without further setup, also under a `base`.

## 0.7.1

### Patch Changes

- 3d96752: Fix `wald grow` to serve `src/assets/*` files (a project's own global stylesheet, images, etc.) at their `config.base`-prefixed URL — previously, a non-default `base` made a freshly-scaffolded project's global stylesheet link 404 in dev, loading the site completely unstyled.

## 0.7.0

### Minor Changes

- 6869670: Add `githubPagesAdapter()` (writes `.nojekyll` and a `404.html` fallback) and `denoDeployAdapter()` (Deno Deploy needs no special static-output shape, so this is a named alias documenting the deploy target) alongside the existing `staticAdapter`/`netlifyAdapter`/`cloudflarePagesAdapter`/`vercelAdapter`.

### Patch Changes

- d225d82: Fix the scoped-component-CSS stylesheet link (`/assets/wald-components.css`) to respect `config.base` in both `wald build` output and `wald grow`'s dev-server route — previously hardcoded to the root path, it 404'd under a non-default `base` (e.g. a GitHub Pages project page). Also adds a regression test confirming a component using both `<style>` and `canopy:*` keeps its scope attribute.
- 8420dd7: Fix `wald grow` to respect `config.base` when routing incoming requests — previously, a non-default `base` (e.g. `/my-forest/`) made every page 404 in dev, since the dev server's routing never accounted for the prefix Vite itself was already correctly adding everywhere else.

## 0.6.0

### Minor Changes

- a90e3e9: Add a `<style>` block to any `.wald` file to write CSS scoped to that component's own markup — every element it renders gets a `data-wald-<hash>` attribute, and its selectors are rewritten to match only elements carrying that attribute. `wald grow` and `wald build` both bundle every component's scoped CSS into a single `/assets/wald-components.css`, linked automatically into any page that actually renders a styled component.

### Patch Changes

- Updated dependencies [a90e3e9]
  - @waldjs/compiler@0.2.0

## 0.5.0

### Minor Changes

- cf624f2: `wald grow` now shows compile and render errors as a readable HTML page (message, file/line, code frame, stack) instead of a bare plain-text 500. The page goes through `transformIndexHtml()` like a normal page response, so the Vite HMR client is still connected and the browser can pick up a live-reload once the underlying file is fixed.

## 0.4.0

### Minor Changes

- 47d0ed8: `wald grow` now live-reloads the browser automatically when a `.wald` page/component or `content/` entry changes, instead of requiring a manual refresh. The dev server's HTTP server is now wired into Vite's HMR websocket, and pages are run through `transformIndexHtml` to inject the Vite client. Since every page is server-rendered fresh per request, reloads are full-page rather than partial/state-preserving hot updates — see [#20](https://github.com/Stefan-Espant/WaldJS/issues/20) for state-preserving component HMR as follow-up work.
- 7883e62: Add `wald:image`'s `<Image src="..." alt="..." widths={[400, 800]} />` for responsive, optimized images. `wald build` resizes the source to each requested width, converts it to WebP, and writes the variants to `dist/assets/optimized/`, producing a matching `srcset`/`sizes` and the source's natural `width`/`height`. Formats WebP can't usefully re-encode (SVG, GIF) pass through unprocessed. `wald grow` skips processing and serves the original file directly. Adds `sharp` as a new dependency of `@waldjs/cli`.
- ac374e0: Add `wald new component <Name>` and `wald new page <route>` to scaffold a `.wald` file in `src/components/` or `src/pages/` without hand-copying an existing one. `wald new page` recognizes dynamic segments (`wald new page blog/[slug]`) and scaffolds a typed `Props` plus a `getStaticPaths()` stub. Both refuse to overwrite an existing file.
- ece732d: Add `wald:prefetch="hover"` / `wald:prefetch="visible"` for prefetching a linked page's HTML before the user clicks — no compiler support needed, since it's a plain HTML attribute on any element with an `href`. `wald grow` and `wald build` both inline a small runtime automatically, but only into pages that actually use the directive; pages without it stay at 0 KB JS. `@waldjs/canopy` gains a new `@waldjs/canopy/prefetch` export.

### Patch Changes

- Updated dependencies [ece732d]
  - @waldjs/canopy@0.2.0

## 0.3.2

### Patch Changes

- 1ee3bed: Fix `wald check` failing on every freshly scaffolded project with `Argument of type 'unknown' is not assignable to parameter of type 'string'` on `blog/[slug].wald`. The generated file used `$$props.slug` without declaring `type Props`, so the compiler fell back to `createTree`'s default `Record<string, unknown>` prop type instead of a typed one. Now declares `type Props = { slug: string }`, matching the pattern used everywhere else typed props are needed.

## 0.3.1

### Patch Changes

- 752e105: Fix the growing-tree loading animation (shown during `wald grow`/`wald build`) leaving stacked, duplicate frames on screen instead of redrawing in place. The animation is 70 columns wide but never checked the terminal's actual width — in a narrower terminal, lines wrap and the cursor-up redraw math no longer lines up with what's on screen. Now falls back to a plain text label when the terminal is too narrow, same as it already did for non-TTY output.

## 0.3.0

### Minor Changes

- a64abf7: `wald plant` (and `create-wald`) now scaffold a fully styled starter instead of unstyled HTML: a dark green gradient background, glossy red 3D buttons and cards, Baloo 2 typography, a navbar/footer, and a styled blog list — matching WaldJS's own brand. `Card` gained an optional `icon` prop; `Counter`'s behavior is unchanged, only restyled.

## 0.2.0

### Minor Changes

- 68defc0: `wald plant` now automatically installs dependencies (detecting npm/pnpm/yarn/bun via the invoking package manager) and prints the matching `dev` command, instead of always suggesting `pnpm install` regardless of how it was invoked.

  Also adds the `create-wald` package, so `npm create wald@latest my-forest` works as a shorter alias for `npx @waldjs/cli plant my-forest`.

## 0.1.1

### Patch Changes

- 2cab7f4: Fix two bugs found via a real `npm install @waldjs/cli` smoke test:

  - The CLI crashed on every command outside the monorepo because `bin/wald.js` unconditionally scanned a `src/` directory that only exists in the workspace, not in a published install.
  - Dynamic `[param].wald` routes failed to build whenever the project had more than one page, because Rollup renames the SSR chunk (e.g. `[slug].js` → `_slug_.js`) and the build step guessed the old filename instead of reading it from the actual bundle output.
