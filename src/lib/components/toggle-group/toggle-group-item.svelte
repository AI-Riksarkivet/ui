<script lang="ts">
	// Adapted from Baby UI's `toggle-group` (Apache-2.0; see THIRD_PARTY.md in this package). One option: a word, an icon
	// with a word, or an icon alone named by `aria-label`.
	import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import { getToggleGroup } from './context.js';
	import { toggleGroup } from './variants.js';

	let {
		value,
		class: className,
		children: content,
		...rest
	}: Omit<ToggleGroupPrimitive.ItemProps, 'children' | 'child'> & { children: Snippet } = $props();

	const group = getToggleGroup();
</script>

<ToggleGroupPrimitive.Item
	{...rest}
	{value}
	data-slot="toggle-group-item"
	class={cn(toggleGroup({ size: group.size }).item(), className)}
>
	{@render content()}
</ToggleGroupPrimitive.Item>
