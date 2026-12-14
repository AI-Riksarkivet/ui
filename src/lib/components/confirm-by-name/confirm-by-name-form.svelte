<script lang="ts">
	// The typed name and the action it arms. The dialog remakes it on every close and open, so what was typed goes
	// with the close.
	import * as AlertDialog from '../alert-dialog/index.js';
	import { buttonVariants } from '../button/index.js';
	import { Input } from '../input/index.js';
	import { namesMatch } from './match.js';

	const id = $props.id();

	let {
		name,
		actionLabel,
		busy,
		error,
		onconfirm,
	}: {
		name: string;
		actionLabel: string;
		busy: boolean;
		error?: string | null;
		onconfirm: () => void | Promise<void>;
	} = $props();

	let typed = $state('');
	const armed = $derived(namesMatch(typed, name));

	function confirm(): void {
		if (!armed || busy) return;
		void onconfirm();
	}
</script>

<form
	class="flex flex-col gap-1.5"
	onsubmit={(event) => {
		event.preventDefault();
		confirm();
	}}
>
	<label for="{id}-name" class="text-foreground text-[0.8125rem]"
		>Type <span class="font-mono">{name}</span> to confirm</label
	>
	<Input
		id="{id}-name"
		bind:value={typed}
		autocomplete="off"
		spellcheck={false}
		class="font-mono"
		aria-invalid={error ? true : undefined}
		aria-describedby={error ? `${id}-error` : undefined}
		disabled={busy}
	/>
	{#if error}
		<p id="{id}-error" role="alert" class="text-destructive-ink text-[0.8125rem]">{error}</p>
	{/if}
</form>
<div class="flex justify-end gap-2">
	<AlertDialog.Cancel disabled={busy}>Cancel</AlertDialog.Cancel>
	<AlertDialog.Action
		data-slot="confirm-by-name-action"
		class={buttonVariants({ variant: 'destructive' })}
		disabled={!armed || busy}
		onclick={confirm}>{actionLabel}</AlertDialog.Action
	>
</div>
