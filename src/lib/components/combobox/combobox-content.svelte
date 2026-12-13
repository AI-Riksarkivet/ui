<script lang="ts">
	// Adapted from Baby UI's `combobox` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens and built on its own popover and command. The popover's content holding a command: give it a
	// `Combobox.Input`, a `Combobox.List` and the rows. A caller that searches itself passes `shouldFilter={false}`.
	import type { ComponentProps } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import Command from '../command/command.svelte';
	import PopoverContent from '../popover/popover-content.svelte';
	import { getCombobox } from './context.js';
	import { type ComboboxSize, combobox } from './variants.js';

	let {
		children,
		class: classProp,
		size = 'default',
		align = 'start',
		shouldFilter = true,
		noun,
		label,
		...rest
	}: ComponentProps<typeof PopoverContent> & {
		size?: ComboboxSize;
		/** False when the caller searches itself and gives only the rows that matched. */
		shouldFilter?: boolean;
		/** What a row is, for the count the search field's live region says. */
		noun?: { one: string; other: string };
		/** The search field's accessible name, given to it as a visually hidden label. */
		label?: string;
	} = $props();

	const styles = $derived(combobox({ size }));
	const root = getCombobox();
</script>

<PopoverContent
	{...rest}
	{align}
	data-slot="combobox-content"
	class={cn(styles.content(), classProp)}
>
	<Command id={root.contentId} {shouldFilter} {noun} {label} class={styles.list()}>
		{@render children?.()}
	</Command>
</PopoverContent>
