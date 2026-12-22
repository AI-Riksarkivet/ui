<script lang="ts">
	// Adapted from Baby UI's `search-input` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in
	// this package), built on this package's own field. A search that narrows what is on the page as it is typed: a
	// magnifier, the field, and a button that clears it, there while there is something to clear, which gives the focus
	// back to the field. Escape clears it too; in an empty field Escape is left to whatever holds the field (a sheet, a
	// dialog).
	import SearchIcon from '@lucide/svelte/icons/search';
	import XIcon from '@lucide/svelte/icons/x';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { FieldSize } from '../../utils/field.js';
	import { Input } from '../input/index.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		onValueChange,
		label,
		placeholder,
		clearLabel = 'Clear the search',
		size = 'default',
		class: className,
		...rest
	}: Omit<HTMLInputAttributes, 'type' | 'value' | 'class' | 'files' | 'size'> & {
		ref?: HTMLElement | null;
		/** What is searched for. Bindable. */
		value?: string;
		onValueChange?: (value: string) => void;
		/** The field's accessible name, and its placeholder unless one is given. */
		label: string;
		/** The clear button's accessible name. */
		clearLabel?: string;
		/** The field's height, a button's. */
		size?: FieldSize;
		/** Sizes the whole field, its icon and button included. */
		class?: string;
	} = $props();

	/** Where the icon stands, the room it and the clear button leave the text, and the button's own size. */
	const LOOK = {
		xs: { icon: 'left-1.5 size-3', field: 'px-6', clear: 'right-0.5 size-4 [&_svg]:size-3' },
		sm: { icon: 'left-2 size-3.5', field: 'px-7', clear: 'right-1 size-5 [&_svg]:size-3.5' },
		default: { icon: 'left-2.5 size-3.5', field: 'px-8', clear: 'right-1 size-6 [&_svg]:size-3.5' },
	} as const;

	function set(next: string): void {
		value = next;
		onValueChange?.(next);
	}

	function onkeydown(e: KeyboardEvent): void {
		if (e.key !== 'Escape' || value === '') return;
		e.preventDefault();
		e.stopPropagation();
		set('');
	}
</script>

<div data-slot="search-input" class={cn('relative w-64', className)}>
	<SearchIcon
		aria-hidden="true"
		class={cn(
			'text-muted-foreground pointer-events-none absolute top-1/2 -translate-y-1/2',
			LOOK[size].icon,
		)}
	/>
	<Input
		{...rest}
		{size}
		bind:ref
		type="search"
		aria-label={label}
		placeholder={placeholder ?? label}
		bind:value={() => value, set}
		{onkeydown}
		class={cn(
			'[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none',
			LOOK[size].field,
		)}
	/>
	{#if value !== ''}
		<button
			type="button"
			aria-label={clearLabel}
			class={cn(
				'text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-ring absolute top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-xs transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2',
				LOOK[size].clear,
			)}
			onclick={() => {
				set('');
				ref?.focus();
			}}
		>
			<XIcon aria-hidden="true" />
		</button>
	{/if}
</div>
