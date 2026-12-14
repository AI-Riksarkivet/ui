<script lang="ts">
	// Fields side by side when there is room, stacked when there is not.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
	bind:this={ref}
	data-slot="field-group"
	class={cn('grid grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] gap-3', className)}
	{...restProps}
>
	{@render children?.()}
</div>
