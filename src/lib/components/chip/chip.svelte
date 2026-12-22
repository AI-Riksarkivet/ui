<script lang="ts" module>
	import { type VariantProps, tv } from 'tailwind-variants';

	// The chip family's look, shared by the static `Chip` and the pressable `ChipButton`: small sentence-case text on a
	// flat block with a small corner, neutral (the quiet band, muted text) or accent (a tint of the accent, the foreground on it). Every
	// fill is opaque, so a chip reads the same over the page as over a picture or a canvas it floats on: the accent
	// tint is the accent mixed into the page colour, never the accent at an alpha over whatever lies beneath.
	export const chipVariants = tv({
		base: 'rounded-xs text-[0.7rem] leading-tight whitespace-nowrap',
		variants: {
			tone: {
				neutral: 'bg-muted text-muted-foreground',
				accent: 'bg-[color-mix(in_oklab,var(--primary)_14%,var(--background))] text-foreground',
			},
		},
		defaultVariants: { tone: 'neutral' },
	});

	export type ChipTone = VariantProps<typeof chipVariants>['tone'];
</script>

<script lang="ts">
	// A small labelled chip: match reasons, tags, statuses. A label and a tone, styled from the tokens so it themes
	// with the rest of the package. `ChipButton` is the same chip as a button.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		label,
		tone = 'neutral',
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLSpanElement>, 'children'>> & {
		label: string;
		tone?: ChipTone;
	} = $props();
</script>

<span
	bind:this={ref}
	data-slot="chip"
	class={cn('inline-block px-1.5 py-0.5', chipVariants({ tone }), className)}
	{...restProps}
>
	{label}
</span>
