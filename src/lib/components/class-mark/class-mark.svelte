<script lang="ts">
	// A class's mark: a small square in the class's own colour, a colour only the caller knows (`#rgb` or `#rrggbb`),
	// so two classes, or two objects of one class, are told apart at a glance. With a `number` (a track's, say) it
	// widens to carry it in black or white, whichever reads at AA on that colour (`inkOn`). Without a colour it is the
	// mark of no class: an empty square with a dashed edge in the secondary text's colour. It is decoration
	// (`aria-hidden`) unless it is given a `label`, which makes it an image of that name; the number is then part of
	// what the caller says in the label.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';
	import { inkOn } from './ink.js';

	let {
		ref = $bindable(null),
		colour,
		number,
		label,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLSpanElement>, 'children'>> & {
		/** The class's colour, `#rgb` or `#rrggbb`; none draws the mark of no class. */
		colour?: string;
		/** A short number drawn on the mark, in tabular figures. */
		number?: number;
		/** A name for the mark when nothing beside it says the class; without one it is decoration. */
		label?: string;
	} = $props();

	const ink = $derived(colour === undefined ? undefined : inkOn(colour));
</script>

<span
	bind:this={ref}
	data-slot="class-mark"
	data-empty={colour === undefined ? '' : undefined}
	role={label ? 'img' : undefined}
	aria-label={label}
	aria-hidden={label ? undefined : 'true'}
	style:background-color={colour}
	style:color={ink}
	class={cn(
		'inline-flex shrink-0 items-center justify-center rounded-2xs',
		number === undefined
			? 'size-2.5'
			: 'h-4 min-w-6 rounded-xs px-1 font-mono text-xs leading-none tabular-nums',
		colour === undefined && 'border-muted-foreground text-foreground border border-dashed',
		className,
	)}
	{...restProps}
>
	{#if number !== undefined}{number}{/if}
</span>
