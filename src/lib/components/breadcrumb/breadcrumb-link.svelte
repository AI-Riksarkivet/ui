<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes, HTMLAnchorElement> = $props();
</script>

<a
	bind:this={ref}
	data-slot="breadcrumb-link"
	class={cn(
		'text-muted-foreground hover:text-foreground focus-visible:ring-ring truncate rounded-none transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2',
		className,
	)}
	{...restProps}
>
	{@render children?.()}
</a>
