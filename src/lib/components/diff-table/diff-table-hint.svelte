<script lang="ts">
	// A line of help, gone once the changes are applied.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { getDiffTable } from './context.js';
	import { diffTableVariants } from './variants.js';

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLSpanElement> = $props();

	const table = getDiffTable('DiffTable.Hint');
</script>

{#if !table.accepted}
	<span
		data-slot="diff-table-hint"
		class={cn(diffTableVariants().hint(), className)}
		{...restProps}
	>
		{@render children?.()}
	</span>
{/if}
