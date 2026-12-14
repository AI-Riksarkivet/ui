<script lang="ts">
	// How many rows of each kind are included, read again as rows are chosen.
	import type { HTMLAttributes } from 'svelte/elements';
	import { Badge } from '../badge/index.js';
	import { cn } from '../../utils/cn.js';
	import { getDiffTable } from './context.js';
	import { DIFF_SIGN, diffPlural } from './diff.js';
	import { diffTableVariants } from './variants.js';

	let { class: className, ...restProps }: HTMLAttributes<HTMLSpanElement> = $props();

	const table = getDiffTable('DiffTable.Counts');
</script>

<span
	data-slot="diff-table-counts"
	aria-live="polite"
	class={cn(diffTableVariants().counts(), className)}
	{...restProps}
>
	<Badge variant="success"
		><span aria-hidden="true">{DIFF_SIGN.added}{table.summary.additions}</span><span class="sr-only"
			>{diffPlural(table.summary.additions, 'addition')}</span
		></Badge
	>
	<Badge variant="destructive"
		><span aria-hidden="true">{DIFF_SIGN.removed}{table.summary.removals}</span><span
			class="sr-only">{diffPlural(table.summary.removals, 'removal')}</span
		></Badge
	>
	<Badge variant="warning"
		><span aria-hidden="true">{DIFF_SIGN.changed}{table.summary.changes}</span><span class="sr-only"
			>{diffPlural(table.summary.changes, 'change')}</span
		></Badge
	>
</span>
