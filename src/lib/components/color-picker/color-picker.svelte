<script lang="ts">
	// A square of the colour itself that opens the panel to change it: what a list of coloured things shows beside each.
	// Disabled it is not faded, since a faded colour is another colour: it takes no press and no tint under the pointer.
	import type { ComponentProps, Snippet } from 'svelte';
	import { cn } from '../../utils/index.js';
	import * as Popover from '../popover/index.js';
	import ColorPanel from './color-panel.svelte';

	let {
		value = $bindable('#000000'),
		alpha = $bindable(),
		mix = [],
		open = $bindable(false),
		label,
		title = label,
		align = 'start',
		disabled = false,
		class: className,
		children,
		...panel
	}: Omit<ComponentProps<typeof ColorPanel>, 'class'> & {
		/** The colours of several things a choice here gives one colour: the square shows the first four of them side by
		 *  side while `value` is empty. */
		mix?: readonly string[];
		open?: boolean;
		/** The square's tooltip, where it says more than its name. */
		title?: string;
		align?: 'start' | 'center' | 'end';
		disabled?: boolean;
		/** The square's own classes, merged over its defaults. */
		class?: string;
		/** Under the panel: what else may be done with this colour, such as going back to the one it had. */
		children?: Snippet;
	} = $props();

	const filled = $derived.by(() => {
		if (value !== '' || mix.length === 0) return value;
		const colours = mix.slice(0, 4);
		const width = 100 / colours.length;
		const stripes = colours.map((colour, i) => `${colour} ${i * width}% ${(i + 1) * width}%`);
		return `linear-gradient(to right, ${stripes.join(', ')})`;
	});
</script>

<Popover.Root bind:open>
	<Popover.Trigger
		{disabled}
		{title}
		aria-label={label}
		class={cn(
			'focus-visible:ring-ring focus-visible:ring-offset-background hover:bg-control aria-expanded:bg-control grid size-6 shrink-0 place-items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:pointer-events-none',
			className,
		)}
	>
		<span
			aria-hidden="true"
			class="block size-4 rounded-xs shadow-[inset_0_0_0_1px_var(--border-strong)]"
			style:background={filled}
			style:opacity={alpha}
		></span>
	</Popover.Trigger>
	<Popover.Content {align} class="grid w-60 gap-3 p-3" role="dialog" aria-label={label}>
		<ColorPanel {...panel} {label} bind:value bind:alpha />
		{@render children?.()}
	</Popover.Content>
</Popover.Root>
