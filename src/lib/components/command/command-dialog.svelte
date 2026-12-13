<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. A command palette: this package's dialog holding a Command.
	// Its title and description are visually hidden (the search field is the visible label) and carry the dialog's
	// accessible name and description. The dialog's own overlay, focus trap and Escape come from the dialog.
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import DialogContent from '../dialog/dialog-content.svelte';
	import DialogDescription from '../dialog/dialog-description.svelte';
	import DialogRoot from '../dialog/dialog.svelte';
	import DialogTitle from '../dialog/dialog-title.svelte';
	import Command from './command.svelte';
	import { commandFrame } from './variants.js';

	let {
		children,
		open = $bindable(false),
		onOpenChange,
		label = 'Command palette',
		description = 'Search for a command to run.',
		shouldFilter = true,
		noun,
		class: classProp,
	}: {
		children?: Snippet;
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		/** The dialog's accessible name, and its search field's. */
		label?: string;
		/** The dialog's accessible description. */
		description?: string;
		/** False when the caller searches itself and gives only the rows that matched. */
		shouldFilter?: boolean;
		/** What a row is, for the count the live region says. */
		noun?: { one: string; other: string };
		class?: string;
	} = $props();
</script>

<DialogRoot bind:open {onOpenChange}>
	<DialogContent data-slot="command-dialog" class={cn(commandFrame().dialog(), classProp)}>
		<DialogTitle class="sr-only">{label}</DialogTitle>
		<DialogDescription class="sr-only">{description}</DialogDescription>
		<Command {shouldFilter} {noun} {label}>
			{@render children?.()}
		</Command>
	</DialogContent>
</DialogRoot>
