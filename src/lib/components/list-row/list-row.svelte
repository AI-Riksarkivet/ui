<script lang="ts">
	// One row of a long list (a list the caller often virtualizes): a button with a leading slot, a label over a line
	// of secondary text, and trailing content. It owns no scrolling and no keys: the caller places it, sizes it (its
	// height through `class`), and moves focus or the active option. Selected, it takes the data table's selected row
	// (a tint of the accent, `data-state="selected"`) and a 2px bar in the accent at its start, so the selection is a
	// shape as well as a colour; hovered it takes the hovered row's tint; with the keyboard a 2px ring is drawn inside
	// it, as on a table row, so a list that clips its overflow never cuts it.
	//
	// `selection` says how the selection is announced (`selection.ts`): an `option` of the caller's listbox
	// (`aria-selected`), the `current` row of a plain list (`aria-current`), or one of many `pressed` (`aria-pressed`).
	// `onclick` gets the click itself, so a caller reads Shift, Ctrl or Meta for a range or an added row.
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';
	import { type ListRowSelection, selectionAttributes } from './selection.js';

	let {
		ref = $bindable(null),
		label,
		description,
		leading,
		trailing,
		selected = false,
		selection = 'current',
		type = 'button',
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLButtonAttributes, 'children' | 'role'>, HTMLButtonElement> & {
		/** The row's name. */
		label: string;
		/** A line of secondary text under the label. */
		description?: string;
		/** What leads the row: an icon, a thumbnail, a mark; never a control (the row is a button). */
		leading?: Snippet;
		/** What ends the row: a count, a time, a badge; never a control. */
		trailing?: Snippet;
		/** Whether the row is selected. */
		selected?: boolean;
		/** How the selection is announced: an `option` of a listbox, the `current` row, or one of many `pressed`. */
		selection?: ListRowSelection;
	} = $props();

	const aria = $derived(selectionAttributes(selection, selected));
</script>

<button
	bind:this={ref}
	data-slot="list-row"
	data-state={selected ? 'selected' : undefined}
	{type}
	{...aria}
	class={cn(
		'flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-none px-3 py-2 text-left text-foreground transition-[background-color,box-shadow] duration-(--duration-fast) outline-none select-none',
		'hover:bg-accent/70 data-[state=selected]:bg-secondary/70 data-[state=selected]:hover:bg-secondary data-[state=selected]:shadow-[inset_2px_0_0_0_var(--primary)]',
		'focus-visible:outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2',
		'disabled:text-muted-foreground disabled:pointer-events-none',
		className,
	)}
	{...restProps}
>
	{#if leading}
		<span data-slot="list-row-leading" class="flex shrink-0 items-center">{@render leading()}</span>
	{/if}
	<span class="flex min-w-0 flex-1 flex-col">
		<span data-slot="list-row-label" class="truncate text-sm">{label}</span>
		{#if description}
			<span data-slot="list-row-description" class="text-muted-foreground truncate text-xs"
				>{description}</span
			>
		{/if}
	</span>
	{#if trailing}
		<span
			data-slot="list-row-trailing"
			class="text-muted-foreground flex shrink-0 items-center gap-2 text-xs"
			>{@render trailing()}</span
		>
	{/if}
</button>
