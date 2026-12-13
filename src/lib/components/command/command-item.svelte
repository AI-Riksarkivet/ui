<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. A row: `onSelect` fires on a click or on Enter while it is
	// the highlighted row; `keywords` are more words the filter matches it by.
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { commandFrame } from './variants.js';

	let {
		ref = $bindable(null),
		children,
		keywords = '',
		class: classProp,
		...rest
	}: Omit<CommandPrimitive.ItemProps, 'keywords'> & {
		/** More words the filter matches the row by, separated by spaces. */
		keywords?: string;
	} = $props();
</script>

<CommandPrimitive.Item
	bind:ref
	keywords={keywords ? keywords.split(/\s+/) : undefined}
	data-slot="command-item"
	class={cn(commandFrame().item(), classProp)}
	{...rest}
>
	{@render children?.()}
</CommandPrimitive.Item>
