<script lang="ts">
	import type { HTMLLiAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLLiAttributes, HTMLLIElement> = $props();
</script>

<li
	bind:this={ref}
	data-slot="breadcrumb-item"
	class={cn('inline-flex min-w-0 items-center gap-1.5', className)}
	{...restProps}
>
	{@render children?.()}
</li>
