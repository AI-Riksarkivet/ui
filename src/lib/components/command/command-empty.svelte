<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. What stands where no row matches: what was searched for, or the caller's
	// own words; the search field says the same aloud.
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { getCommand } from './context.js';
	import { nothingMatches } from './score.js';
	import { commandFrame } from './variants.js';

	let {
		ref = $bindable(null),
		class: classProp,
		children,
		...rest
	}: CommandPrimitive.EmptyProps = $props();

	const command = getCommand();
	$effect(() => (ref ? command.stand(ref) : undefined));
</script>

<CommandPrimitive.Empty
	bind:ref
	data-slot="command-empty"
	class={cn(commandFrame().empty(), classProp)}
	{...rest}
>
	{#if children}{@render children()}{:else}{nothingMatches(command.noun, command.search)}{/if}
</CommandPrimitive.Empty>
