<script lang="ts">
	// What changed between two sides of a thing (two versions of a schema, a draft and what is saved), one row per
	// changed field. Read-only by default; `selectable` gives each row a checkbox and the table an Apply, for a review
	// that picks which changes to keep. `rows` is the whole diff: the counts and Apply read it, `DiffTable.Row` draws
	// each row.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';
	import { type DiffTableColumns, setDiffTable } from './context.js';
	import { type DiffRow, diffSummary, seedDiffIncluded } from './diff.js';
	import { diffTableVariants } from './variants.js';

	let {
		ref = $bindable(null),
		rows,
		selectable = false,
		included = $bindable(),
		onIncludedChange,
		accepted = $bindable(false),
		onAcceptedChange,
		onApply,
		columns,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		rows: DiffRow[];
		/** Rows can be left out with a checkbox, and Apply takes the rest. */
		selectable?: boolean;
		/** Which rows are kept, by key. Bindable; left unset, the table owns it. */
		included?: Record<string, boolean>;
		onIncludedChange?: (included: Record<string, boolean>) => void;
		/** Bindable. */
		accepted?: boolean;
		onAcceptedChange?: (accepted: boolean) => void;
		onApply?: (keys: string[]) => void;
		/** The column heads' words. */
		columns?: Partial<DiffTableColumns>;
	} = $props();

	let own = $state<Record<string, boolean> | undefined>(undefined);
	const map = $derived(selectable ? (included ?? own ?? seedDiffIncluded(rows)) : {});
	const summary = $derived(diffSummary(rows, map));
	const heads = $derived({
		change: 'Change',
		field: 'Field',
		category: 'Kind',
		detail: 'Value',
		...columns,
	});

	setDiffTable({
		get rows() {
			return rows;
		},
		get included() {
			return map;
		},
		get selectable() {
			return selectable;
		},
		get accepted() {
			return accepted;
		},
		get summary() {
			return summary;
		},
		get columns() {
			return heads;
		},
		setRow(row, next) {
			const updated = { ...map, [row.key]: next };
			if (included === undefined) own = updated;
			else included = updated;
			onIncludedChange?.(updated);
		},
		apply() {
			accepted = true;
			onAcceptedChange?.(true);
			onApply?.(summary.keys);
		},
	});
</script>

<div
	bind:this={ref}
	data-slot="diff-table"
	class={cn(diffTableVariants().root(), className)}
	{...restProps}
>
	{@render children?.()}
</div>
