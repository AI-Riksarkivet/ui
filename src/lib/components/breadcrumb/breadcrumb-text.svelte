<script lang="ts">
	// A level of the trail that is no page of its own (a group): named to place the reader, never linked.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> = $props();
</script>

<span
	bind:this={ref}
	data-slot="breadcrumb-text"
	class={cn('text-muted-foreground truncate', className)}
	{...restProps}
>
	{@render children?.()}
</span>
