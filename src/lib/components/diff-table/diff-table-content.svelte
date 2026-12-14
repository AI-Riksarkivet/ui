<script lang="ts">
	// The table itself, with its heads; `DiffTable.Row` children fill the body. The kind column is drawn only when a
	// row has a kind, and the checkbox column only when rows can be chosen.
	import type { HTMLTableAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { getDiffTable } from './context.js';
	import { diffTableVariants } from './variants.js';

	let { class: className, children, ...restProps }: HTMLTableAttributes = $props();

	const table = getDiffTable('DiffTable.Content');
	const s = diffTableVariants();
	const hasCategory = $derived(table.rows.some((row) => row.category));
</script>

<div data-slot="diff-table-content" class={s.body()}>
	<table class={cn(s.table(), className)} {...restProps}>
		<thead>
			<tr>
				<th scope="col" class={cn(s.head(), s.signHead())}
					><span class="sr-only">{table.columns.change}</span></th
				>
				<th scope="col" class={s.head()}>{table.columns.field}</th>
				{#if hasCategory}<th scope="col" class={cn(s.head(), s.category())}
						>{table.columns.category}</th
					>{/if}
				<th scope="col" class={s.head()}>{table.columns.detail}</th>
				{#if table.selectable}<th scope="col" class={cn(s.head(), s.checkHead())}
						><span class="sr-only">Include</span></th
					>{/if}
			</tr>
		</thead>
		<tbody>{@render children?.()}</tbody>
	</table>
</div>
