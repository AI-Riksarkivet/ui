<script lang="ts">
	// Adapted from Baby UI's `combobox` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens and built on its own popover and command. The root is the popover's: a trigger, and content
	// holding a command whose search field takes focus when it opens.
	import { Popover as BitsPopover } from 'bits-ui';
	import { setCombobox } from './context.js';

	let { open = $bindable(false), children, ...rest }: BitsPopover.RootProps = $props();

	const uid = $props.id();
	const contentId = `${uid}-content`;
	setCombobox({
		get open() {
			return open;
		},
		contentId,
	});
</script>

<BitsPopover.Root bind:open {...rest}>
	{@render children?.()}
</BitsPopover.Root>
