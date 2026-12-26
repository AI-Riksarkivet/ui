# Using @ui-kit/core in an app

An app depends on this repository at a commit, compiles the package from source with its own Vite and Svelte, and
imports one stylesheet and one Vite plugin. The two apps it was made for, the workbench and Sjöbod's console, are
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

| Package                     | Why it is a peer                                                                                                                                                                                                                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `svelte`                    | The components are compiled by the app's Svelte; two copies of the runtime break reactivity and context.                                                                                                                                                                                                             |
| `bits-ui`                   | Its dismissable and escape layers are registered in globals and its parts share context; two copies would let a dialog in one copy and a menu in the other each think it is on top. A patch the app applies to `bits-ui` (through `patchedDependencies` in its own root) applies to the one copy the components use. |
| `@internationalized/date`   | Bits UI's own peer: its date parts compare and step the date objects it makes, so they and the date-range picker share one copy. The picker takes and gives ISO strings, so an app need not import it.                                                                                                               |
| `tailwindcss`               | The app's Tailwind compiles the package's classes along with its own.                                                                                                                                                                                                                                                |
| `vite`                      | The plugin builds the boot script with the app's Vite.                                                                                                                                                                                                                                                               |
| `gsap` (optional)           | Only `@ui-kit/core/motion` imports it; an app that does not import that subpath need not install it. GSAP registers its plugins globally, so the app's one copy must be the one used.                                                                                                                                |
| `horizon-layout` (optional) | Only `@ui-kit/core/dock` imports it, at 2.1.1 or a later 2.1.x (the dock reads the tab strip by a class the library does not document); the app imports its stylesheet, which must be of the copy the dock draws with.                                                                                               |
| `svelte-sonner` (optional)  | Only `@ui-kit/core/toast` imports it; its toast queue is a module global, so the toaster and every `toast()` call must share the app's one copy.                                                                                                                                                                     |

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

### A dock

`@ui-kit/core/dock` draws an app's panels in `horizon-layout` (an optional peer, `~2.1.1`) with what the library
leaves to its host: closing and opening a panel, maximizing one, and popping one out and back to where it stood. The app
imports the library's structural sheet and then the package's theme for it, both under `layer(base)`, from its main
stylesheet (so a popout window, which copies the page's stylesheets, finds them):

```css
@import 'horizon-layout/horizon-layout.css' layer(base);
@import '@ui-kit/core/styles/horizon-layout.css' layer(base);
```

The app gives the list of its panels and holds the arrangement:

```svelte
<script lang="ts">
	import {
		Dock,
		docked,
		homeOf,
		LayoutAutosave,
		readStoredLayout,
		type Arranged,
		type DockPanel,
		type LayoutConfig,
		type LayoutStore,
	} from '@ui-kit/core/dock';
	import * as Alert from '@ui-kit/core/alert';
	import { Button } from '@ui-kit/core/button';
	import { onDestroy } from 'svelte';
	import { goto } from '$app/navigation';

	const panels: DockPanel[] = $derived([
		{ id: 'list', title: 'Letters', icon: List, group: 'All letters', about: 'Every letter', content: list },
		{ id: 'map', title: 'Map', group: 'All letters', unavailable: noPlaces, content: map },
	]);
	const FIRST: LayoutConfig = { root: { tabs: ['list'], activeTabIndex: 0 } };

	// Where a layout is kept is the app's: this one in the browser, under a key of its own.
	const KEY = 'letters-dock';
	const store: LayoutStore = {
		loadLayout() {
			const text = localStorage.getItem(KEY);
			if (text === null) return { status: 'absent' };
			try {
				return readStoredLayout(JSON.parse(text), ['list', 'map']);
			} catch {
				return { status: 'unreadable', detail: 'it is not JSON' };
			}
		},
		saveLayout(layout) {
			if (this.loadLayout().status === 'unreadable') return false;
			return this.reset(layout);
		},
		reset(layout) {
			localStorage.setItem(KEY, JSON.stringify(layout));
			return true;
		},
	};
	let unreadable = $state<string | null>(null);
	const autosave = new LayoutAutosave(store, { onRefused: (detail) => (unreadable = detail) });
	const read = autosave.read();
	if (read.status === 'unreadable') unreadable = read.detail;
	let arranged = $state.raw<Arranged>(docked(read.status === 'ok' ? read.layout : FIRST));
	onDestroy(() => autosave.dispose());

	function reset(): void {
		autosave.reset(FIRST);
		unreadable = null;
		arranged = docked(FIRST);
	}
</script>

{#if unreadable}
	<Alert.Root>
		<Alert.Description>
			Your saved layout could not be read ({unreadable}). It has not been changed.
		</Alert.Description>
		<Button size="xs" onclick={reset}>Reset layout</Button>
	</Alert.Root>
{/if}
<Dock
	bind:arranged={
		() => arranged,
		(next) => {
			arranged = next;
			autosave.schedule(homeOf(next));
		}
	}
	{panels}
	main="list"
	onfollow={(href) => void goto(href)}
/>
```

- **What is stored is `homeOf(arranged)`**: the arrangement with every popped-out panel docked where it stood, since no
  window outlives its page.
- **A stored layout that cannot be read is never written over** until the person asks for it (`reset` above). The app
  shows its first layout meanwhile and says why, and `LayoutAutosave` stores no change.
- **A panel is mounted anew** when its tab is shown, moved, maximized or popped out. What has to survive that (what was
  read, typed or chosen) lives in a module, never in a component's state.
- **A panel reads no Svelte context of the page**: a popped-out one is mounted in another window, outside the page's
  component tree, where `getContext` finds nothing. The dock gives its panels none; what a panel needs, its snippet
  passes as props or it imports.
- **The panels may change**: one that leaves `panels` leaves the arrangement and its home too, so it is not stored, and
  one given later opens as any other. Give a panel that cannot be opened for now with its reason (`unavailable`) instead.
- **A link followed in a popped-out panel**, or in a dialog it opened there, is handed to `onfollow`; without it that small
  window loads the app.
- **The two stylesheets load with the app**, never with the route or the panel: a popout window copies what the page has
  when it opens.
- **Sizes and frames in a popped-out panel are its own window's**: `@ui-kit/core/element-size` (`observeSize`, `frameIn`)
  reads them there, where `bind:clientWidth` and the page's `ResizeObserver` and `requestAnimationFrame` do not.
- **More than the defaults**: `bring` and `close` replace where a panel opens and what closing does, `groupControls` adds
  controls to a group's, and an app may keep more beside the layout (a type extending `Arranged`), which every operation
  carries along. The operations are pure functions
  over plain layouts, in `@ui-kit/core/dock/layout`. The mounted dock (`bind:this`, a `DockHandle`)
  brings a panel in front, focuses or maximizes one, and shows another arrangement leaving the reader where they are.

The theme draws every docked group as a card on the page: `--dock-radius` (8px, the card's corner) and `--dock-gap` (6px
between two panels) are set on the layout's root and may be set again there. A panel fills its card and draws no edge or
corner of its own. Nothing is drawn under the tabs, so a panel that opens on a toolbar needs no line above it either, and
the controls of the tabs and of a group are transparent until the pointer is over the group or the keyboard's focus in
it: a browser test that looks for one finds it in its place at `opacity: 0`.

### An activity center

`@ui-kit/core/activity-center` is a bell with the list of what a person did and how each ended. The log is the app's: it
gives the `entries`, newest first, and how many are `unread`, and empties or marks them seen when asked (`onclear`,
`onopen`). An entry says its `outcome`; one that succeeded is marked and not worded, and for the others what the
app wants said in place of "Failed" or "Not confirmed", such as a response's status, is `outcomeText`, and what it was about is drawn by the `about` snippet.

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
