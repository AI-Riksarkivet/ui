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
	import { Input } from '../input/index.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		onValueChange,
		label,
		placeholder,
		clearLabel = 'Clear the search',
		class: className,
		...rest
	}: Omit<HTMLInputAttributes, 'type' | 'value' | 'class' | 'files'> & {
		ref?: HTMLElement | null;
		/** What is searched for. Bindable. */
		value?: string;
		onValueChange?: (value: string) => void;
		/** The field's accessible name, and its placeholder unless one is given. */
		label: string;
		/** The clear button's accessible name. */
		clearLabel?: string;
		/** Sizes the whole field, its icon and button included. */
		class?: string;
	} = $props();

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
		class="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2"
	/>
	<Input
		{...rest}
		bind:ref
		type="search"
		aria-label={label}
		placeholder={placeholder ?? label}
		bind:value={() => value, set}
		{onkeydown}
		class="h-8 pr-8 pl-8 [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
	/>
	{#if value !== ''}
		<button
			type="button"
			aria-label={clearLabel}
			class="text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-ring absolute top-1/2 right-1 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-none transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2"
			onclick={() => {
				set('');
				ref?.focus();
			}}
		>
			<XIcon class="size-3.5" aria-hidden="true" />
		</button>
	{/if}
</div>
