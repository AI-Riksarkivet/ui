<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { diffTableVariants } from './variants.js';

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span
	data-slot="diff-table-title"
	class={cn(diffTableVariants().title(), className)}
	{...restProps}
>
	{@render children?.()}
</span>
