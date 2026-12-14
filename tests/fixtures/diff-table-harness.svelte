<script lang="ts">
	import * as DiffTable from '../../src/lib/components/diff-table/index.js';
	import type { DiffRow } from '../../src/lib/components/diff-table/index.js';

	let {
		rows,
		selectable = false,
		onApply,
	}: { rows: DiffRow[]; selectable?: boolean; onApply?: (keys: string[]) => void } = $props();
</script>

<DiffTable.Root {rows} {selectable} {onApply}>
	<DiffTable.Header><DiffTable.Title>Diff</DiffTable.Title><DiffTable.Counts /></DiffTable.Header>
	<DiffTable.Content aria-label="Changes">
		{#each rows as row (row.key)}<DiffTable.Row {row} />{/each}
	</DiffTable.Content>
	{#if selectable}<DiffTable.Footer><DiffTable.Apply /></DiffTable.Footer>{/if}
</DiffTable.Root>
