<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. The list and its viewport, which Bits UI measures into
	// `--bits-command-list-height` so the list eases to its new height as rows are filtered. It is a listbox, which
	// may hold only rows and groups: `Empty` and `Loading` go beside it, inside the command, never in it.
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { commandFrame } from './variants.js';

	let {
		ref = $bindable(null),
		class: classProp,
		children,
		...rest
	}: CommandPrimitive.ListProps = $props();
</script>

<CommandPrimitive.List
	bind:ref
	data-slot="command-list"
	class={cn(commandFrame().list(), classProp)}
	{...rest}
>
	<CommandPrimitive.Viewport>{@render children?.()}</CommandPrimitive.Viewport>
</CommandPrimitive.List>
