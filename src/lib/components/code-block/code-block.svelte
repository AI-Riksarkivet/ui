<script lang="ts">
	// Code, a command or a log, as plain text: a header with a title and actions (a copy button), the content, a
	// footer. It renders text only and bundles no highlighter, so nothing in it evaluates code or loads a grammar.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { WithElementRef } from '../../utils/types.js';
	import { setCodeBlock } from './context.js';
	import { type CodeBlockSize, type CodeBlockVariant, codeBlockVariants } from './variants.js';

	let {
		ref = $bindable(null),
		variant = 'default',
		size = 'default',
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		variant?: CodeBlockVariant;
		size?: CodeBlockSize;
	} = $props();

	const styles = $derived(codeBlockVariants({ variant, size }));
	setCodeBlock({
		get styles() {
			return styles;
		},
	});
</script>

<div
	bind:this={ref}
	data-slot="code-block"
	data-variant={variant}
	data-size={size}
	class={cn(styles.root(), className)}
	{...restProps}
>
	{@render children?.()}
</div>
