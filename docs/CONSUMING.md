# Using @ui-kit/core in an app

An app depends on this repository at a commit, compiles the package from source with its own Vite and Svelte, and
imports one stylesheet and one Vite plugin. The two apps it was made for, the workbench and rask's console, are
SvelteKit single-page apps built with Vite and bun; the steps below are written for that setup.

There is no release, tag or registry publish, and none is needed: the commit is the version.

## 1. The dependency

In the app's `package.json`, pinned to a full commit sha:

```json
{
	"dependencies": {
		"@ui-kit/core": "github:<owner>/<repository>#<full commit sha>",
		"@internationalized/date": "^3.12.4",
		"bits-ui": "2.18.1",
		"svelte": "^5.56.8",
		"tailwindcss": "^4.3.3"
	},
	"devDependencies": {
		"@tailwindcss/vite": "^4.3.3",
		"vite": "^8.3.8"
	}
}
```

`bun install` clones the repository at that commit and installs it whole, `src/` included, and `bun.lock` records the
resolved commit. Pin a sha, never a branch: a branch moves under the lockfile. `git+https://github.com/<owner>/<repository>.git#<sha>`
is the same dependency spelled as a URL.

The dependency's key must be exactly `@ui-kit/core`: the imports name it, and the Vite plugin leaves the package out of
pre-bundling by that name (`optimizeDeps.exclude`). Install it by its git spec only, never by a registry version range:
the package is not published, and the `@ui-kit` scope on a public registry may belong to someone else.

### Peer dependencies: the app owns one copy of each

| Package                    | Why it is a peer                                                                                                                                                                                                                                                                                                     |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `svelte`                   | The components are compiled by the app's Svelte; two copies of the runtime break reactivity and context.                                                                                                                                                                                                             |
| `bits-ui`                  | Its dismissable and escape layers are registered in globals and its parts share context; two copies would let a dialog in one copy and a menu in the other each think it is on top. A patch the app applies to `bits-ui` (through `patchedDependencies` in its own root) applies to the one copy the components use. |
| `@internationalized/date`  | Bits UI's own peer: its date parts compare and step the date objects it makes, so they and the date-range picker share one copy. The picker takes and gives ISO strings, so an app need not import it.                                                                                                               |
| `tailwindcss`              | The app's Tailwind compiles the package's classes along with its own.                                                                                                                                                                                                                                                |
| `vite`                     | The plugin builds the boot script with the app's Vite.                                                                                                                                                                                                                                                               |
| `gsap` (optional)          | Only `@ui-kit/core/motion` imports it; an app that does not import that subpath need not install it. GSAP registers its plugins globally, so the app's one copy must be the one used.                                                                                                                                |
| `svelte-sonner` (optional) | Only `@ui-kit/core/toast` imports it; its toast queue is a module global, so the toaster and every `toast()` call must share the app's one copy.                                                                                                                                                                     |

### The bits-ui patch: the app applies this repository's hunks

`patches/bits-ui@2.18.1.patch` is part of the contract. The app's own patch of `bits-ui` (named in `patchedDependencies`
in its root `package.json`) carries every hunk of this one, so its one copy of `bits-ui` behaves as the components were
built and tested against; an app that patches more keeps its own hunks beside these. With no patch of its own, the app
copies the file into its `patches/` and names it:

```json
{ "patchedDependencies": { "bits-ui@2.18.1": "patches/bits-ui@2.18.1.patch" } }
```

Its hunks: the dismissable and escape layers keep a plain value in their global maps (a closing layer no longer warns
`derived_inert` on Escape), and the date-range field takes a `value` with an end and no start (without it, a
`DateRangePicker` whose `start` is empty ignores the app's writes to `end`, and clearing `start` alone leaves the old
start on screen). A commit that changes this file says so, and the app takes the change into its own patch.

### Dependencies the package brings itself

`@lucide/svelte` (icons), `@tanstack/table-core` (the data table's engine), `clsx`, `tailwind-merge`,
`tailwind-variants` (class composition), `tw-animate-css` (the enter and exit utilities the overlays use) and
`@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-mono` (the fonts). They hold no global state, so an app that
also depends on one of them at another version only pays for the second copy in size.

## 2. The stylesheet

The app's main stylesheet:

```css
@import 'tailwindcss';
@import '@ui-kit/core/styles.css';
```

`styles.css` brings the fonts (IBM Plex Sans at 400, 500 and 600, IBM Plex Mono at 400, self-hosted), `tw-animate-css`, the themes and the
tokens, and an `@source` that points Tailwind at the package's own sources, its stories and tests left out (their
classes lay out a demo and would only add rules to the app's stylesheet). Tailwind 4 skips `node_modules` when it
looks for classes, and an `@source` path is read relative to the stylesheet that declares it, so this one works
wherever the package is installed: the app writes no `@source` for the package. Were an app to import only
`@ui-kit/core/styles/tokens.css`, it would need the line itself, relative to its stylesheet, for example
`@source '../node_modules/@ui-kit/core/src';`.

A strict CSP needs `font-src 'self'` (the fonts are emitted as the app's own assets) and `style-src 'unsafe-inline'`
(Svelte and Bits UI set inline positioning and transition styles).

## 3. The Vite plugin and the boot script

Name the appearance options once, in a module both the config and the app import:

```ts
// src/lib/appearance-options.ts
import type { AppearanceOptions } from '@ui-kit/core/appearance';

export const APPEARANCE: AppearanceOptions = {
	storageKey: '<the app>-appearance', // where the choice is kept in localStorage
	defaults: { theme: 'ink', mode: 'dark' }, // what a first visit gets (default: ink, following the system)
};
```

```ts
// vite.config.ts
import { uiKit } from '@ui-kit/core/vite';
import { APPEARANCE } from './src/lib/appearance-options.ts';

export default defineConfig({
	plugins: [uiKit(APPEARANCE), tailwindcss(), sveltekit({/* … */})],
});
```

`uiKit` does two things:

- it leaves the package out of Vite's dependency pre-bundling, so the dev server compiles its `.svelte`, `.ts` and
  `.svelte.ts` sources with the app's own transforms (pre-bundled, a `.svelte.ts` module fails to parse);
- it emits `/appearance-boot.js` into the browser build and serves it from the dev server: one classic script, built
  from the same record definition the store reads, with the app's options inlined.

Load the script in `<head>`, before anything paints (`src/app.html` in SvelteKit):

```html
<script src="%sveltekit.assets%/appearance-boot.js"></script>
```

It is same-origin, so a strict CSP with `script-src 'self'` admits it with no hash. It puts the kept theme and mode on
`<html>` (`data-theme`, the `dark` class, `color-scheme`) before the first paint.

Then start the store once, in the root layout, with the same options:

```svelte
<script lang="ts">
	import '../app.css';
	import { appearance } from '@ui-kit/core/appearance';
	import { APPEARANCE } from '#lib/appearance-options.ts';

	let { children } = $props();
	$effect(() => appearance.start(APPEARANCE));
</script>

{@render children()}
```

`appearance.start()` takes over from the boot script: it derives a custom accent against the page's measured surfaces,
follows the system's mode when the mode is `system`, and keeps every change under the same key. A canvas that draws
with the tokens reads `appearance.resolved` to know when to read them again.

## 4. Using components

Import from the per-component subpaths:

```svelte
<script lang="ts">
	import { Button } from '@ui-kit/core/button';
	import * as Tabs from '@ui-kit/core/tabs';
	import { AppearanceMenu, AccentDialog } from '@ui-kit/core/appearance';
</script>
```

The root `@ui-kit/core` re-exports a few common pieces (button, badge, dialog, card, select, chip, sort-header,
utils) for convenience; the subpaths are canonical. The full list of subpaths is the `exports` map in `package.json`.

### A dock on horizon-layout 2.x (optional)

The package does not depend on horizon-layout. An app that docks with it imports its structural sheet and then the
package's theme for it, both under `layer(base)`, from the app's main stylesheet (so a popout window, which copies the
page's stylesheets, finds them):

```css
@import 'horizon-layout/horizon-layout.css' layer(base);
@import '@ui-kit/core/styles/horizon-layout.css' layer(base);
```

The theme draws every docked group as a card on the page: `--dock-radius` (8px, the card's corner) and `--dock-gap` (6px
between two panels) are set on the layout's root and may be set again there. A panel fills its card and draws no edge or
corner of its own. Nothing is drawn under the tabs, so a panel that opens on a toolbar needs no line above it either, and
the controls of the tabs and of a group are transparent until the pointer is over the group or the keyboard's focus in
it: a browser test that looks for one finds it in its place at `opacity: 0`.

## 5. Upgrading

Change the sha in `package.json` to the new commit and run `bun install`; `bun.lock` records it. Read the commits in
between for anything a consumer must change (a renamed prop, a removed subpath); a change that breaks consumers says
so in its commit message.

## 6. What was proven, and how

A scratch SvelteKit 3 app outside this repository installed the package from a local clone as
`git+file://<clone>#<sha>` with bun 1.4.2: `node_modules/@ui-kit/core` held `src/`, `vite/` and the rest of the
repository, and the tree held one copy of `svelte` and of `bits-ui`. It imported `styles.css`, used `uiKit`,
built with `vite build` (adapter-static, a hashed CSP with `script-src 'self'`), passed `svelte-check`, and rendered
buttons, badges, tabs, a dialog, the copy button, the block mark and the appearance menu in a browser with no console
error, in the production build and on the dev server. With the app's own JavaScript blocked, a stored choice
(`moss`, dark) was on `<html>` from the boot script alone; with it allowed, the choice was there by the time the
document was interactive, before any module ran.

Not yet proven, because nothing is pushed: the `github:` and `git+https:` forms resolving from GitHub (bun documents
both; the commit-pinned `git+file:` form above is the same resolver with a local URL). Not tested: a
server-rendered consumer (both apps are single-page apps).
