<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { codeBlockContext } from './context.js';

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();

	const ctx = codeBlockContext();
	const styles = $derived(ctx.styles);
</script>

<div data-slot="code-block-actions" class={cn(styles.actions(), className)} {...restProps}>
	{@render children?.()}
</div>
