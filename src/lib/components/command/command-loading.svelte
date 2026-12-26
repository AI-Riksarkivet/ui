<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens.
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { getCommand } from './context.js';
	import { commandFrame } from './variants.js';

	let {
		ref = $bindable(null),
		class: classProp,
		...rest
	}: CommandPrimitive.LoadingProps = $props();

	const command = getCommand();
	$effect(() => (ref ? command.stand(ref) : undefined));
</script>

<CommandPrimitive.Loading
	bind:ref
	data-slot="command-loading"
	class={cn(commandFrame().loading(), classProp)}
	{...rest}
/>
