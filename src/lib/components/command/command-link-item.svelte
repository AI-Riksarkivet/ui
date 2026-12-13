<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. A row that is a link (Bits UI's LinkItem): a click or Enter
	// follows its `href`, so a client-side router reads it as any link.
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { commandFrame } from './variants.js';

	let {
		ref = $bindable(null),
		children,
		keywords = '',
		class: classProp,
		...rest
	}: Omit<CommandPrimitive.LinkItemProps, 'keywords'> & {
		/** More words the filter matches the row by, separated by spaces. */
		keywords?: string;
	} = $props();
</script>

<CommandPrimitive.LinkItem
	bind:ref
	keywords={keywords ? keywords.split(/\s+/) : undefined}
	data-slot="command-item"
	class={cn(commandFrame().item(), 'no-underline', classProp)}
	{...rest}
>
	{@render children?.()}
</CommandPrimitive.LinkItem>
