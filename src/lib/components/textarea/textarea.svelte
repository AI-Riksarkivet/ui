<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { fieldFocus, fieldSurface } from '../../utils/field.js';
	import { cn, type WithElementRef } from '../../utils/index.js';

	type Props = WithElementRef<HTMLTextareaAttributes>;

	let {
		ref = $bindable(null),
		value = $bindable(),
		class: className,
		'data-slot': dataSlot = 'textarea',
		...restProps
	}: Props = $props();
</script>

<textarea
	bind:this={ref}
	data-slot={dataSlot}
	class={cn(
		fieldSurface,
		fieldFocus,
		'placeholder:text-muted-foreground w-full min-w-0 px-2.5 text-base disabled:border-border-strong disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed md:text-sm min-h-16 py-1.5',
		className,
	)}
	bind:value
	{...restProps}></textarea>
