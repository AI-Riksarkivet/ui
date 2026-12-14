<script lang="ts">
	// The code: a `code` string, or `CodeBlock.Line` rows for a diff. The `pre` is a focusable scroll region (`role="region"`), named
	// by the caller's `aria-label` or `aria-labelledby`, so a keyboard can scroll a long line into view.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import CodeBlockLine from './code-block-line.svelte';
	import { codeBlockContext } from './context.js';
	import { codeLines } from './lines.js';

	let {
		code,
		wrap = false,
		lineNumbers = false,
		startLine = 1,
		class: className,
		children,
		...restProps
	}: HTMLAttributes<HTMLPreElement> & {
		/** Plain text; split into lines when `lineNumbers` is set. */
		code?: string;
		/** Wrap long lines rather than scroll sideways. */
		wrap?: boolean;
		lineNumbers?: boolean;
		/** The first line's number. */
		startLine?: number;
	} = $props();

	const ctx = codeBlockContext();
	const styles = $derived(ctx.styles);
	const lines = $derived(code !== undefined && lineNumbers ? codeLines(code) : null);
</script>

<!-- Defined outside the pre, so its own layout whitespace is collapsed: only the text it holds is preformatted. -->
{#snippet body()}
	<code data-slot="code-block-code" class={styles.code()}>
		{#if lines}
			{#each lines as line, index (index)}
				<CodeBlockLine>{line}</CodeBlockLine>
			{/each}
		{:else if code !== undefined}
			{code}
		{:else}
			{@render children?.()}
		{/if}
	</code>
{/snippet}

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<pre
	data-slot="code-block-content"
	data-wrap={wrap || undefined}
	data-numbered={lineNumbers || undefined}
	role="region"
	dir="ltr"
	tabindex={0}
	style:counter-reset="line {startLine - 1}"
	class={cn(styles.content(), className)}
	{...restProps}>{@render body()}</pre>
