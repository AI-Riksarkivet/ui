<script lang="ts">
	// Renders a story once per shipped theme and mode, side by side, each panel carrying its own `data-theme` and mode
	// class, so one view (and one axe pass) covers every appearance. The tokens are declared on `[data-theme]`, `.light`
	// and `.dark`, so a panel repaints whatever <html> carries.
	import type { Snippet } from 'svelte';
	import { THEMES } from '../src/lib/appearance/core.js';

	let { children }: { children: Snippet } = $props();
	const MODES = ['light', 'dark'] as const;
</script>

<div class="grid grid-cols-2 gap-px">
	{#each THEMES as theme (theme.id)}
		{#each MODES as mode (mode)}
			<section
				data-theme={theme.id}
				class={[mode, 'bg-background text-foreground flex flex-col gap-3 p-4']}
				aria-label="{theme.label}, {mode}"
			>
				<p class="text-muted-foreground text-xs tracking-[0.07em] uppercase">
					{theme.label} · {mode}
				</p>
				{@render children()}
			</section>
		{/each}
	{/each}
</div>
