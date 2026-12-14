<script lang="ts">
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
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
	role="presentation"
	aria-hidden="true"
	data-slot="breadcrumb-separator"
	class={cn('text-muted-foreground inline-flex shrink-0 [&>svg]:size-3.5', className)}
	{...restProps}
>
	{#if children}{@render children()}{:else}<ChevronRight />{/if}
</li>
