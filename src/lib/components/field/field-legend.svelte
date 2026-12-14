<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLLegendElement>, HTMLLegendElement> = $props();
</script>

<legend
	bind:this={ref}
	data-slot="field-legend"
	class={cn('text-muted-foreground mb-1 text-[0.6875rem] tracking-[0.07em] uppercase', className)}
	{...restProps}
>
	{@render children?.()}
</legend>
