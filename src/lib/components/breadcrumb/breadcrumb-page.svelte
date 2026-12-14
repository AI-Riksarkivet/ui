<script lang="ts">
	// The page the reader is on: text, never a link, marked `aria-current="page"`.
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
	data-slot="breadcrumb-page"
	aria-current="page"
	class={cn('text-foreground truncate', className)}
	{...restProps}
>
	{@render children?.()}
</span>
