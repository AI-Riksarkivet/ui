<script lang="ts">
	// Adapted from Baby UI's `combobox` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens and built on its own popover and command. The trigger is a field-like button taking the combobox role
	// (a select-only combobox whose popup is a dialog, WAI-ARIA 1.2), so it needs a name of its own: `aria-label` or a
	// label's `aria-labelledby`; the text it shows is its value.
	import { ChevronDown } from '@lucide/svelte';
	import { Popover as BitsPopover, type WithoutChild } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { getCombobox } from './context.js';
	import { type ComboboxSize, combobox } from './variants.js';

	let {
		ref = $bindable(null),
		children,
		class: classProp,
		size = 'default',
		...rest
	}: WithoutChild<BitsPopover.TriggerProps> & { size?: ComboboxSize } = $props();

	const styles = $derived(combobox({ size }));
	const root = getCombobox();
</script>

<BitsPopover.Trigger
	bind:ref
	role="combobox"
	aria-controls={root.open ? root.contentId : undefined}
	data-slot="combobox-trigger"
	class={cn(styles.trigger(), classProp)}
	{...rest}
>
	<span>{@render children?.()}</span>
	<ChevronDown aria-hidden="true" class={styles.chevron()} />
</BitsPopover.Trigger>
