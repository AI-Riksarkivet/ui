<script lang="ts" module>
	/**
	 * The chip button's horizontal padding on each side, in CSS pixels, fixed whatever the root font size. A chip's
	 * width is its label's advance at the font size the caller gives it (IBM Plex Sans, weight 400, no tracking: a
	 * chip is never uppercase) plus twice this, capped at its max width, so a caller that places chips without overlap
	 * can measure them before they are drawn.
	 */
	export const CHIP_PADDING_X = 6;
</script>

<script lang="ts">
	// A chip that is a button: a label floating over a picture or a canvas, say, that selects its item when pressed.
	// It looks like `Chip` (the same tones from `chipVariants`), adds a hover, a selected look (the accent's solid fill,
	// `data-state="selected"` and `aria-current`) and the package's focus ring, and truncates its label at its max
	// width: the label stays whole in the markup, so the accessible name is the full label. Its height and font size
	// are the caller's to set through `class` (`h-6 text-[13px]`), the horizontal padding is `CHIP_PADDING_X`.
	//
	// `focusable={false}` is for a pointer-only overlay whose keyboard route is elsewhere: a press never moves focus
	// (the mousedown's default is prevented) and Tab never stops on it (`tabindex="-1"`); it stays a named button for
	// assistive technology.
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';
	import { chipVariants, type ChipTone } from './chip.svelte';

	let {
		ref = $bindable(null),
		label,
		tone = 'neutral',
		selected = false,
		focusable = true,
		type = 'button',
		class: className,
		onmousedown,
		...restProps
	}: WithElementRef<Omit<HTMLButtonAttributes, 'children'>, HTMLButtonElement> & {
		/** The chip's text, and its accessible name. */
		label: string;
		tone?: ChipTone;
		/** Whether the chip's item is the selected one: drawn in the accent's solid fill. */
		selected?: boolean;
		/** Whether a press or Tab may give it focus (on by default). */
		focusable?: boolean;
	} = $props();

	function onMouseDown(event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) {
		if (!focusable) event.preventDefault();
		onmousedown?.(event);
	}
</script>

<button
	bind:this={ref}
	data-slot="chip-button"
	data-state={selected ? 'selected' : undefined}
	aria-current={selected ? 'true' : undefined}
	tabindex={focusable ? undefined : -1}
	{type}
	style:padding-inline="{CHIP_PADDING_X}px"
	class={cn(
		chipVariants({ tone }),
		'inline-flex max-w-48 min-w-0 cursor-pointer items-center py-0.5 text-left transition-[background-color,color] duration-(--duration-fast) outline-none select-none',
		'focus-visible:ring-ring focus-visible:ring-offset-background focus-visible:ring-2 focus-visible:ring-offset-1',
		'disabled:bg-muted disabled:text-muted-foreground disabled:pointer-events-none',
		tone === 'accent'
			? 'hover:bg-[color-mix(in_oklab,var(--primary)_22%,var(--background))]'
			: 'hover:bg-accent hover:text-foreground',
		'data-[state=selected]:bg-primary data-[state=selected]:text-primary-foreground data-[state=selected]:hover:bg-primary-hover',
		className,
	)}
	onmousedown={onMouseDown}
	{...restProps}
>
	<span data-slot="chip-button-label" class="min-w-0 truncate">{label}</span>
</button>
