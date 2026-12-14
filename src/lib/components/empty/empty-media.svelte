<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';
	import { type EmptyMediaTone, type EmptyMediaVariant, emptyMediaVariants } from './variants.js';

	let {
		ref = $bindable(null),
		variant = 'default',
		tone = 'neutral',
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		variant?: EmptyMediaVariant;
		tone?: EmptyMediaTone;
	} = $props();
</script>

<div
	bind:this={ref}
	aria-hidden="true"
	data-slot="empty-media"
	data-variant={variant}
	class={cn(emptyMediaVariants({ variant, tone }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
