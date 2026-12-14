<script lang="ts" module>
	import { type VariantProps, tv } from 'tailwind-variants';

	// Under reduced motion the turn slows to two seconds rather than stopping: a still spinner reads as a hang.
	export const spinnerVariants = tv({
		base: 'shrink-0 animate-[spin_850ms_linear_infinite] motion-reduce:animate-[spin_2s_linear_infinite]',
		variants: {
			size: {
				sm: 'size-3.5',
				default: 'size-4',
				lg: 'size-6',
				xl: 'size-10',
			},
		},
		defaultVariants: { size: 'default' },
	});

	export type SpinnerSize = NonNullable<VariantProps<typeof spinnerVariants>['size']>;
</script>

<script lang="ts">
	// An indeterminate wait with a name: a `status` region, so a screen reader hears what is loading once, rather than
	// silence where a sighted person sees motion. The region mounts empty and its words arrive a frame later: a screen
	// reader announces text that changes inside a live region it already knows, and neither a region inserted already
	// holding its text nor its `aria-label` is reliably read. `showLabel` shows the words beside the ring, which is what
	// a page wants where its loading line used to be plain text; without it they are visually hidden.
	import { onMount } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		size = 'default',
		label = 'Loading',
		showLabel = false,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLSpanElement>, 'children'>> & {
		size?: SpinnerSize;
		/** What is loading, announced: "Loading members" tells more than "Loading". */
		label?: string;
		/** Show the label beside the ring as well as announcing it. */
		showLabel?: boolean;
	} = $props();

	let ready = $state(false);
	onMount(() => {
		const frame = requestAnimationFrame(() => (ready = true));
		return () => cancelAnimationFrame(frame);
	});
</script>

<span
	bind:this={ref}
	role="status"
	data-slot="spinner"
	class={cn('text-muted-foreground inline-flex items-center gap-2 text-sm', className)}
	{...restProps}
>
	<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" class={spinnerVariants({ size })}>
		<circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1.8" opacity="0.22" />
		<path
			d="M14.2 8A6.2 6.2 0 0 0 8 1.8"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="square"
		/>
	</svg>
	<span data-slot="spinner-label" class={showLabel ? undefined : 'sr-only'}
		>{ready ? label : ''}</span
	>
</span>
