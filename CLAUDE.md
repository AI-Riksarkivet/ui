# CLAUDE.md

Guidance for agents working in this repository.

## What this is

`@ui-kit/core`, a Svelte 5 + Bits UI + Tailwind 4 design system, consumed by apps from source (exports name `src/`),
pinned to a commit of this repository. One package at the root. `DESIGN.md` is the specification; `docs/CONSUMING.md`
is the contract with the apps.

## Rules that are easy to break

- **No consumer's name**, anywhere in the package: identifiers, classes, storage keys, copy, comments, stories, tests.
  A value only an app knows is an option or a prop. (`PROVENANCE.md` and `docs/CONSUMING.md` may name the apps as
  examples.)
- **No organisation's name**, in any tracked file's contents or path, any case: the package is `@ui-kit/core` and
  names no owner. `scripts/forbidden-names.ts` enforces it in `make check`, and in the pre-commit hook (`prek.toml`)
  once `make install` has installed it; no CI runs it. A file that must name one is listed in
  `scripts/forbidden-names.allow` with its reason, and the list is empty.
- **No app code**: no routes, no fetching, no API client, no domain view of one app's records.
- **Tokens only** for colour; the radius scale for corners; the type scale for text, at 400, and at 500 for what names
  or acts; the motion tokens for transitions, and reduced motion respected.
- **Never copy Svelte Bits** (its licence forbids redistribution in a bundle). Baby UI (Apache-2.0) may be adapted, with
  a row in `THIRD_PARTY.md` saying what changed.
- **No runtime code evaluation** (`eval`, `new Function`) and no WebGL/WebGPU: consumers run a strict CSP.
- **Every component** has its subpath export in `package.json`, a story covering its variants and states, and a test
  for any logic that is not markup.
- **Svelte autofixer on every component** you write or change (`bunx @sveltejs/mcp svelte-autofixer <file>`, or the
  Svelte MCP), and load the Svelte skills before editing `.svelte` or `.svelte.ts`.
- **The appearance record** (`src/lib/appearance/core.ts`) is read by both the store and the boot script the Vite
  plugin (`vite/index.js`) builds; change it in one place and both follow. `vite/index.js` stays plain JavaScript
  (Node loads it from `node_modules`, where it strips no types).
- A change to tokens or themes re-checks the contrast floors in `DESIGN.md` in the browser, every theme, both modes.

## Commands

Bun only (`bun`, `bunx`); never npm, npx or pnpm.

| Goal      | Command                                                                     |
| --------- | --------------------------------------------------------------------------- |
| Install   | `make install` (dependencies and the pre-commit hook)                       |
| All gates | `make check` (forbidden names, fmt:check, lint, svelte-check, knip, vitest) |
| Format    | `bun run fmt`                                                               |
| Tests     | `bun run test`                                                              |
| Storybook | `make storybook` (port 6006); `bun run build-storybook`                     |
| axe       | `make axe` (every story, light and dark; `AXE_THEMES=all`)                  |
| Layout    | `make layout` (what a browser lays out and names, of the stories it names)  |

Storybook telemetry is off in `.storybook/main.ts` and through `STORYBOOK_DISABLE_TELEMETRY=1` in the scripts.
