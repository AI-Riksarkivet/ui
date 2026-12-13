<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. The keys that run a row, at its end.
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import { commandFrame } from './variants.js';

	let { children, class: classProp, ...rest }: HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span {...rest} data-slot="command-shortcut" class={cn(commandFrame().shortcut(), classProp)}>
	{@render children?.()}
</span>
