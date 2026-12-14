<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { diffTableVariants } from './variants.js';

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div
	data-slot="diff-table-header"
	class={cn(diffTableVariants().header(), className)}
	{...restProps}
>
	{@render children?.()}
</div>
