<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { type CodeBlockLineVariant, codeBlockLineVariants } from './variants.js';

	let {
		variant = 'default',
		class: className,
		children,
		...restProps
	}: HTMLAttributes<HTMLSpanElement> & { variant?: CodeBlockLineVariant } = $props();

	const newline = '\n';
</script>

<!-- An empty line holds a newline, so a copied selection keeps its blank lines. -->
<span
	data-slot="code-block-line"
	data-variant={variant}
	class={cn(codeBlockLineVariants({ variant }), className)}
	{...restProps}
	><span class="min-w-0"
		>{#if children}{@render children()}{:else}{newline}{/if}</span
	></span
>
