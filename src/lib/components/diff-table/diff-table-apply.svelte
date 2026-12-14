<script lang="ts">
	// Applies the included rows, then stands as the "N applied" confirmation.
	import { Badge } from '../badge/index.js';
	import { Button } from '../button/index.js';
	import { getDiffTable } from './context.js';
	import { diffPlural } from './diff.js';

	let { label = 'Apply', class: className }: { label?: string; class?: string } = $props();

	const table = getDiffTable('DiffTable.Apply');
</script>

{#if table.accepted}
	<Badge data-slot="diff-table-applied" variant="success" role="status"
		>{diffPlural(table.summary.total, 'change')} applied</Badge
	>
{:else}
	<Button
		data-slot="diff-table-apply"
		size="sm"
		disabled={table.summary.total === 0}
		onclick={table.apply}
		class={className}>{label} {diffPlural(table.summary.total, 'change')}</Button
	>
{/if}
