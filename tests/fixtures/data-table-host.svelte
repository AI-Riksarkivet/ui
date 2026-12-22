<script lang="ts">
	// A host for the DataTable component tests: one row per entry, a name column and a column of the
	// controls a row commonly holds (a button, a link, a field), so a test can tell a click or a key on
	// the row from one on a control inside it; and two columns that show no head, one named by its id and one by
	// its `headerLabel`.
	import { untrack } from 'svelte';
	import {
		DataTable,
		createSvelteTable,
		getCoreRowModel,
		getPaginationRowModel,
		renderSnippet,
		type ColumnDef,
	} from '../../src/lib/components/data-table/index.js';

	type Row = { id: string; name: string };

	let {
		rows,
		onrowclick,
		rowLabel,
		refreshing = false,
		pageSize,
	}: {
		rows: Row[];
		onrowclick: (row: Row) => void;
		rowLabel?: (row: Row) => string;
		refreshing?: boolean;
		pageSize?: number;
	} = $props();

	const columns: ColumnDef<Row>[] = [
		{ accessorKey: 'name', header: 'Name' },
		{
			id: 'controls',
			header: 'Controls',
			cell: ({ row }) => renderSnippet(controls, row.original),
		},
		{ id: 'rowActions_menu', cell: () => '' },
		{ id: 'more', meta: { headerLabel: 'More actions' }, cell: () => '' },
	];

	const table = createSvelteTable({
		get data() {
			return rows;
		},
		columns,
		getCoreRowModel: getCoreRowModel(),
		...(untrack(() => pageSize) === undefined
			? {}
			: {
					getPaginationRowModel: getPaginationRowModel(),
					initialState: { pagination: { pageIndex: 0, pageSize: untrack(() => pageSize) } },
				}),
	});
</script>

{#snippet controls(row: Row)}
	<button type="button">Edit {row.name}</button>
	<a href="#{row.id}">Go to {row.name}</a>
	<input aria-label="Note for {row.name}" />
{/snippet}

<DataTable {table} {onrowclick} {rowLabel} {refreshing} />
