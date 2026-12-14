<script lang="ts">
	import type { HTMLOlAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLOlAttributes, HTMLOListElement> = $props();
</script>

<ol
	bind:this={ref}
	data-slot="breadcrumb-list"
	class={cn('text-muted-foreground flex min-w-0 flex-wrap items-center gap-1.5', className)}
	{...restProps}
>
	{@render children?.()}
</ol>
