<script lang="ts">
	// The folded middle of a trail, as a small square control: put it as the `child` of a menu trigger that lists the
	// hidden levels, so every ancestor stays one press away. It is a button named by `label`.
	import Ellipsis from '@lucide/svelte/icons/ellipsis';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		label = 'Show the hidden levels',
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLButtonAttributes, 'children'>, HTMLButtonElement> & {
		label?: string;
	} = $props();
</script>

<button
	bind:this={ref}
	type="button"
	data-slot="breadcrumb-ellipsis"
	aria-label={label}
	class={cn(
		'text-muted-foreground hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground focus-visible:ring-ring inline-grid size-6 shrink-0 place-items-center rounded-none transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2 [&>svg]:size-3.5',
		className,
	)}
	{...restProps}
>
	<Ellipsis aria-hidden="true" />
</button>
