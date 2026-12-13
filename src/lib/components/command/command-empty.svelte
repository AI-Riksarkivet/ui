<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens.
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { commandFrame } from './variants.js';

	let { ref = $bindable(null), class: classProp, ...rest }: CommandPrimitive.EmptyProps = $props();
</script>

<CommandPrimitive.Empty
	bind:ref
	data-slot="command-empty"
	class={cn(commandFrame().empty(), classProp)}
	{...rest}
/>
