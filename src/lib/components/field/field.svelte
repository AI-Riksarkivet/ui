<script lang="ts">
	// A form field as one unit: a label, the control, a description and an error, wired by id. The control is the
	// caller's, rendered from `children`, which is given the props that tie it to the field (`id`, `aria-describedby`
	// naming the description and the error, `aria-invalid` while there is an error): spread them onto the control and
	// the label names it, the description and the error describe it, and an error is announced as it appears.
	// `inline` lays the label and the control out on one row, for compact settings rows.
	import type { Snippet } from 'svelte';
	import { cn } from '../../utils/index.js';
	import {
		type FieldControlProps,
		type FieldErrorEntry,
		fieldControlProps,
		fieldErrorMessages,
	} from './errors.js';

	const ownId = $props.id();

	let {
		label,
		description,
		error,
		required = false,
		inline = false,
		id = ownId,
		class: className,
		children,
	}: {
		label?: string;
		description?: string;
		/** A message, or several; nothing (or only blanks) is no error. */
		error?: FieldErrorEntry | readonly FieldErrorEntry[];
		/** Marks the control `aria-required`; the label carries no mark, so say it in the label if it matters. */
		required?: boolean;
		inline?: boolean;
		/** The control's id; one is made when none is given. */
		id?: string;
		class?: string;
		children: Snippet<[FieldControlProps]>;
	} = $props();

	const messages = $derived(fieldErrorMessages(error));
	const control = $derived(
		fieldControlProps(id, {
			description: Boolean(description) && !inline,
			error: messages.length > 0,
			required,
		}),
	);
</script>

<div
	data-slot="field"
	data-invalid={messages.length > 0 || undefined}
	class={cn(
		inline ? 'flex items-center justify-between gap-3' : 'flex flex-col gap-1.5',
		className,
	)}
>
	{#if label}
		<label data-slot="field-label" for={id} class="text-foreground text-xs font-medium"
			>{label}</label
		>
	{/if}
	<div class={inline ? 'flex items-center gap-2' : 'contents'}>
		{@render children(control)}
	</div>
	{#if description && !inline}
		<span
			data-slot="field-description"
			id="{id}-description"
			class="text-muted-foreground text-[0.8125rem]">{description}</span
		>
	{/if}
	{#if messages.length > 0}
		<div
			data-slot="field-error"
			id="{id}-error"
			role="alert"
			class="text-destructive-ink text-[0.8125rem]"
		>
			{#if messages.length === 1}
				{messages[0]}
			{:else}
				<ul class="ml-4 flex list-disc flex-col gap-0.5">
					{#each messages as message (message)}<li>{message}</li>{/each}
				</ul>
			{/if}
		</div>
	{/if}
</div>
