<script lang="ts">
	// A key as it is printed on a keyboard, beside what it does: one key or one chord a cap ("Ctrl+S"), several ways a cap
	// each. In a tooltip, which is drawn in the text's colour, the cap is a tint of the page's.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';

	let { class: className, children, ...rest }: HTMLAttributes<HTMLElement> = $props();
</script>

<kbd
	data-slot="kbd"
	class={cn(
		'bg-control text-muted-foreground inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-xs px-1.5 font-mono text-xs leading-none whitespace-nowrap',
		'in-data-[slot=tooltip-content]:bg-background/20 in-data-[slot=tooltip-content]:text-background',
		className,
	)}
	{...rest}>{@render children?.()}</kbd
>
