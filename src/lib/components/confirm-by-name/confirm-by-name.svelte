<script lang="ts">
	// A destructive action that asks for the thing's name, typed. Its action is armed only while the field holds the
	// name exactly (`namesMatch`), and editing the field disarms it again, so the consent is to destroy this thing,
	// not to have once typed something. The field is labelled with what to type; Enter in the field confirms once it
	// is armed; Escape and Cancel close it. While the caller's request runs (`busy`) both buttons and Escape wait. The
	// dialog stays open until the caller closes it (`open`), so a refusal can be read in `error` beside the field.
	import type { Snippet } from 'svelte';
	import * as AlertDialog from '../alert-dialog/index.js';
	import ConfirmByNameForm from './confirm-by-name-form.svelte';

	let {
		open = $bindable(false),
		onOpenChange,
		title,
		name,
		actionLabel,
		busy = false,
		error,
		onconfirm,
		children,
	}: {
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		title: string;
		/** What must be typed: the name of what is destroyed. */
		name: string;
		/** The action button's words, e.g. "Drop table". */
		actionLabel: string;
		busy?: boolean;
		/** A refusal to show beside the field (announced). */
		error?: string | null;
		onconfirm: () => void | Promise<void>;
		/** What happens, said plainly: what goes, what stays, for how long it can be brought back. */
		children?: Snippet;
	} = $props();

	function setOpen(next: boolean): void {
		if (busy && !next) return;
		open = next;
		onOpenChange?.(next);
	}
</script>

<AlertDialog.Root bind:open={() => open, setOpen}>
	<AlertDialog.Content data-slot="confirm-by-name">
		<AlertDialog.Title>{title}</AlertDialog.Title>
		<AlertDialog.Description>
			{@render children?.()}
		</AlertDialog.Description>
		<!-- Keyed by `open`: every close and every open starts the form afresh, whoever changed it, even while the
		     content is still on screen for its exit. -->
		{#key open}
			<ConfirmByNameForm {name} {actionLabel} {busy} {error} {onconfirm} />
		{/key}
	</AlertDialog.Content>
</AlertDialog.Root>
