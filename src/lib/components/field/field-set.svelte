<script lang="ts">
	// A group of fields under one legend, as a `fieldset`, so the legend names the group for a screen reader.
	import type { HTMLFieldsetAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLFieldsetAttributes, HTMLFieldSetElement> = $props();
</script>

<fieldset
	bind:this={ref}
	data-slot="field-set"
	class={cn('flex min-w-0 flex-col gap-4 border-0 p-0', className)}
	{...restProps}
>
	{@render children?.()}
</fieldset>
