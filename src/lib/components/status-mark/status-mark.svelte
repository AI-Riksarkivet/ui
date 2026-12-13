<script lang="ts" module>
	import { type VariantProps, tv } from 'tailwind-variants';

	// A status's mark: a small sharp square in a token tone, the square a badge opens with, standing alone. The tones
	// are the chip's two (neutral, accent) and the badge's three statuses; each clears 3:1 as a mark on the page.
	export const statusMarkVariants = tv({
		base: 'inline-block shrink-0 rounded-none',
		variants: {
			tone: {
				neutral: 'bg-muted-foreground',
				accent: 'bg-primary',
				success: 'bg-success',
				warning: 'bg-warning',
				destructive: 'bg-destructive',
			},
			size: { sm: 'size-1.5', md: 'size-2', lg: 'size-2.5' },
		},
		defaultVariants: { tone: 'neutral', size: 'md' },
	});

	export type StatusMarkTone = VariantProps<typeof statusMarkVariants>['tone'];
	export type StatusMarkSize = VariantProps<typeof statusMarkVariants>['size'];
</script>

<script lang="ts">
	// The mark says its status to assistive technology through `label`, a word set visually hidden beside it, since a
	// colour alone says nothing to a person who cannot see it. Without a label it is decoration (`aria-hidden`), for a
	// caller that says the status in words elsewhere.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		tone = 'neutral',
		size = 'md',
		label,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLSpanElement>, 'children'>> & {
		tone?: StatusMarkTone;
		size?: StatusMarkSize;
		/** The status in words, read by assistive technology and never shown; without one the mark is decoration. */
		label?: string;
	} = $props();
</script>

<span
	bind:this={ref}
	data-slot="status-mark"
	data-tone={tone}
	aria-hidden={label ? undefined : 'true'}
	class={cn('inline-flex shrink-0 items-center', className)}
	{...restProps}
>
	<span data-slot="status-mark-square" aria-hidden="true" class={statusMarkVariants({ tone, size })}
	></span>
	{#if label}<span class="sr-only">{label}</span>{/if}
</span>
