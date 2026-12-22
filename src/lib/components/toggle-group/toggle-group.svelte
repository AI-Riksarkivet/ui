<script lang="ts">
	// Adapted from Baby UI's `toggle-group` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in
	// this package). One choice of a few, all on show: how a list is shown, which half of it. A radio group to assistive
	// technology (arrows move between the options, Space or Enter chooses), so one is always chosen: a press on the
	// chosen option keeps it. A choice that shows a panel of its own is tabs; one of many is a select.
	import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import { setToggleGroup } from './context.js';
	import { followChosen } from './segment.js';
	import { toggleGroup, type ToggleGroupSize } from './variants.js';

	let {
		value = $bindable(),
		onValueChange,
		label,
		size = 'default',
		disabled = false,
		class: className,
		children,
		...rest
	}: Omit<
		ToggleGroupPrimitive.RootProps,
		'type' | 'value' | 'onValueChange' | 'children' | 'child' | 'class' | 'ref'
	> & {
		/** The chosen option's value. Bindable. */
		value: string;
		/** Called with the value of an option newly chosen. */
		onValueChange?: (value: string) => void;
		/** The group's accessible name, e.g. "Show as". */
		label: string;
		size?: ToggleGroupSize;
		class?: string;
		children: Snippet;
	} = $props();

	setToggleGroup({
		get size() {
			return size;
		},
	});

	let root = $state<HTMLElement | null>(null);
	let indicator = $state<HTMLSpanElement>();
	$effect(() => {
		if (root && indicator) return followChosen(root, indicator);
	});

	const styles = $derived(toggleGroup({ size }));

	/** The primitive answers '' for a press on the chosen option, which here chooses nothing new. */
	function choose(next: string): void {
		if (next === '' || next === value) return;
		value = next;
		onValueChange?.(next);
	}
</script>

<!-- The primitive names the element a plain group, though its options are radios; the group they belong to is said here. -->
<ToggleGroupPrimitive.Root
	{...rest}
	type="single"
	bind:value={() => value, choose}
	bind:ref={root}
	{disabled}
	data-slot="toggle-group"
	aria-label={label}
	class={cn(styles.root(), className)}
>
	{#snippet child({ props })}
		<div {...props} role="radiogroup">
			<span
				bind:this={indicator}
				aria-hidden="true"
				data-slot="toggle-group-indicator"
				class={styles.indicator()}
			></span>
			{@render children()}
		</div>
	{/snippet}
</ToggleGroupPrimitive.Root>
