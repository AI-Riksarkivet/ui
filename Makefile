# The repository's gates, all through bun. `make check` is what must pass before a change is pushed.
.PHONY: install check storybook build-storybook axe layout

export STORYBOOK_DISABLE_TELEMETRY := 1

install:
	bun install --frozen-lockfile
	prek install

check:
	bun scripts/forbidden-names.ts
	bun run fmt:check
	bun run lint
	bun run check
	bun run knip
	bun run test

storybook:
	bun run storybook

build-storybook:
	bun run build-storybook

# axe over every story of a fresh Storybook build, in a light and a dark theme at a desktop viewport; fails on any
# serious or critical violation. AXE_THEMES=all runs every shipped theme in both modes.
axe: build-storybook
	bun scripts/axe.ts

# What the browser's own layout and accessibility tree say of the stories `scripts/layout.ts` names, over a fresh
# Storybook build.
layout: build-storybook
	bun scripts/layout.ts
