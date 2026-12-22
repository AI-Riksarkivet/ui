<script lang="ts">
	import type { HTMLInputAttributes, HTMLInputTypeAttribute } from 'svelte/elements';
	import { fieldFocus, fieldSize, type FieldSize, fieldSurface } from '../../utils/field.js';
	import { cn, type WithElementRef } from '../../utils/index.js';

	type InputType = Exclude<HTMLInputTypeAttribute, 'file'>;

	/** `size` is the field's height, not the attribute that counts characters: a field's width is the caller's. */
	type Props = WithElementRef<
		Omit<HTMLInputAttributes, 'type' | 'size'> &
			(
				| { type: 'file'; files?: FileList; size?: undefined }
				| { type?: InputType; files?: undefined; size?: FieldSize }
			)
	>;

	let {
		ref = $bindable(null),
		value = $bindable(),
		type,
		files = $bindable(),
		size = 'default',
		class: className,
		'data-slot': dataSlot = 'input',
		...restProps
	}: Props = $props();

	const look = $derived(
		cn(
			fieldSurface,
			fieldFocus,
			fieldSize[size],
			'placeholder:text-muted-foreground w-full min-w-0 py-1 text-base disabled:border-border-strong disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed',
			size === 'xs' ? 'md:text-xs' : 'md:text-sm',
			className,
		),
	);
</script>

{#if type === 'file'}
	<input
		bind:this={ref}
		data-slot={dataSlot}
		class={cn(
			'file:mr-2.5 file:inline-flex file:h-6 file:cursor-pointer file:items-center file:rounded-xs file:border-0 file:bg-control file:px-2.5 file:text-sm file:font-medium file:text-foreground file:transition-colors file:duration-(--duration-fast) hover:file:bg-control-hover',
			look,
		)}
		type="file"
		bind:files
		bind:value
		{...restProps}
	/>
{:else}
	<input bind:this={ref} data-slot={dataSlot} class={look} {type} bind:value {...restProps} />
{/if}
