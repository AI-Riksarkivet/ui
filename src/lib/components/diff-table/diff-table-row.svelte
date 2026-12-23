<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { Badge } from '../badge/index.js';
	import Checkbox from '../checkbox/checkbox.svelte';
	import { isPlainClick } from '../../utils/click.js';
	import { cn } from '../../utils/cn.js';
	import { getDiffTable } from './context.js';
	import { DIFF_SIGN, type DiffRow, isDiffRowIncluded } from './diff.js';
	import { diffRowVariants } from './variants.js';

	let {
		row,
		class: className,
		...restProps
	}: { row: DiffRow } & Omit<HTMLAttributes<HTMLTableRowElement>, 'onclick'> = $props();

	const table = getDiffTable('DiffTable.Row');
	const hasCategory = $derived(table.rows.some((r) => r.category));
	const on = $derived(!table.selectable || isDiffRowIncluded(row, table.included));
	const choosable = $derived(table.selectable && !table.accepted);
	const r = $derived(diffRowVariants({ change: row.change, included: on, selectable: choosable }));

	// The checkbox takes its own clicks; the rest of the row is a larger target for a pointer.
	function onclick(event: MouseEvent): void {
		if (!choosable || !isPlainClick(event)) return;
		if ((event.target as Element).closest('[data-slot=checkbox]')) return;
		table.setRow(row, !on);
	}
</script>

<tr
	data-slot="diff-table-row"
	data-change={row.change}
	data-included={on}
	class={cn(r.row(), className)}
	{onclick}
	{...restProps}
>
	<td class={r.sign()}
		><span aria-hidden="true">{DIFF_SIGN[row.change]}</span><span class="sr-only">{row.change}</span
		></td
	>
	<th scope="row" class={cn(r.label(), 'font-normal')}>{row.label}</th>
	{#if hasCategory}
		<td class={r.category()}>
			{#if row.category}<Badge variant="outline">{row.category}</Badge>{/if}
		</td>
	{/if}
	<td
		class={r.detail()}
		title={row.before === undefined ? row.detail : `${row.before} → ${row.detail}`}
	>
		{#if row.change === 'changed' && row.before !== undefined}
			<span class={r.before()}>{row.before}</span>
			<span aria-hidden="true"> → </span><span class="sr-only">, now </span>{row.detail}
		{:else}
			{row.detail}
		{/if}
	</td>
	{#if table.selectable}
		<td class={r.check()}>
			<Checkbox
				checked={on}
				disabled={table.accepted}
				aria-label="Include {row.label}"
				onCheckedChange={(next) => table.setRow(row, next === true)}
			/>
		</td>
	{/if}
</tr>
