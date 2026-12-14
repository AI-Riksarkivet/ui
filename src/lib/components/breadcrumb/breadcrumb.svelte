<script lang="ts">
	// A trail to the current page. Part names follow shadcn: `List` of `Item`s, each a `Link` up the trail, a `Text`
	// for a level that is no page of its own, or the `Page` the reader is on; a `Separator` between them; and an
	// `Ellipsis` to put in a menu trigger where the trail's middle folds away on a narrow row.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		label = 'Breadcrumb',
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		/** The landmark's name. */
		label?: string;
	} = $props();
</script>

<nav
	bind:this={ref}
	data-slot="breadcrumb"
	aria-label={label}
	class={cn('min-w-0 text-sm', className)}
	{...restProps}
>
	{@render children?.()}
</nav>
