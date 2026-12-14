<script lang="ts">
	// An empty state: a list, a table, a search with nothing in it, or a first run. Plain markup; a page that needs the
	// title as a heading puts one inside `Empty.Title`. Media is decoration; the title and description carry the
	// meaning.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';
	import {
		type EmptyAlign,
		type EmptyLayout,
		type EmptySize,
		type EmptyVariant,
		emptyVariants,
	} from './variants.js';

	let {
		ref = $bindable(null),
		variant = 'default',
		layout = 'vertical',
		align = 'center',
		size = 'default',
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		variant?: EmptyVariant;
		layout?: EmptyLayout;
		align?: EmptyAlign;
		size?: EmptySize;
	} = $props();
</script>

<div
	bind:this={ref}
	data-slot="empty"
	data-layout={layout}
	data-align={align}
	data-size={size}
	class={cn(emptyVariants({ variant, layout, align, size }).root(), className)}
	{...restProps}
>
	{@render children?.()}
</div>
