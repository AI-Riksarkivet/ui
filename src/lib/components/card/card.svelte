<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { cardVariants } from './variants.js';

	// The shared surface: a step of background with a hairline round it.
	let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div data-slot="card" class={cn(cardVariants(), className)} {...rest}>
	{@render children?.()}
</div>
