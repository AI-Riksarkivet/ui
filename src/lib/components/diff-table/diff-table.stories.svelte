<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import * as DiffTable from './index.js';
	import type { DiffRow } from './index.js';

	const { Story } = defineMeta({ title: 'Components/DiffTable', tags: ['autodocs'] });

	const ROWS: DiffRow[] = [
		{ key: 'a', label: 'caption', category: 'string', detail: 'string', change: 'added' },
		{ key: 'b', label: 'legacy_id', category: 'integer', detail: 'int32', change: 'removed' },
		{
			key: 'c',
			label: 'score',
			category: 'number',
			before: 'float',
			detail: 'double',
			change: 'changed',
		},
	];
</script>

<Story name="Read only">
	<div class="w-[36rem]">
		<DiffTable.Root rows={ROWS} columns={{ field: 'Column', category: 'Kind', detail: 'Type' }}>
			<DiffTable.Header>
				<DiffTable.Title>Version 4 to version 7</DiffTable.Title>
				<DiffTable.Counts />
			</DiffTable.Header>
			<DiffTable.Content aria-label="Schema changes">
				{#each ROWS as row (row.key)}<DiffTable.Row {row} />{/each}
			</DiffTable.Content>
		</DiffTable.Root>
	</div>
</Story>

<Story name="Choosing what to apply">
	<div class="w-[36rem]">
		<DiffTable.Root rows={ROWS} selectable>
			<DiffTable.Header>
				<DiffTable.Title>Draft against saved</DiffTable.Title>
				<DiffTable.Counts />
			</DiffTable.Header>
			<DiffTable.Content aria-label="Changes to apply">
				{#each ROWS as row (row.key)}<DiffTable.Row {row} />{/each}
			</DiffTable.Content>
			<DiffTable.Footer>
				<DiffTable.Hint>Untick a change to leave it out.</DiffTable.Hint>
				<DiffTable.Apply />
			</DiffTable.Footer>
		</DiffTable.Root>
	</div>
</Story>

<Story name="No differences">
	<div class="w-[36rem]">
		<DiffTable.Root rows={[]}>
			<DiffTable.Header
				><DiffTable.Title>Version 4 to version 5</DiffTable.Title><DiffTable.Counts
				/></DiffTable.Header
			>
			<DiffTable.Content aria-label="Schema changes" />
		</DiffTable.Root>
	</div>
</Story>
