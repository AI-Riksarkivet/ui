<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { diffTableVariants } from './variants.js';

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div
	data-slot="diff-table-footer"
	class={cn(diffTableVariants().footer(), className)}
	{...restProps}
>
	{@render children?.()}
</div>
