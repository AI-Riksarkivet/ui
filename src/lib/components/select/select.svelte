<script lang="ts" module>
	/** A row for the Select. Exported because consumers type their own options array with it —
	 *  keeping it private is what sent them to a second Select in another package. */
	export interface SelectOption {
		value: string;
		label: string;
		disabled?: boolean;
	}
</script>

<script lang="ts">
	// The design-system single-select, built on the bits-ui@2 headless primitive (keyboard nav, typeahead,
	// focus + portal positioning come from bits-ui). Its API is a value, a list of options, a placeholder,
	// an accessible name and a disabled flag. The listbox is PORTALLED — only the open select's options mount — which is what the e2e
	// drives (getByLabel(trigger) to open, then getByRole('option')). Styled with the shadcn design tokens.
	import { Check, ChevronDown } from '@lucide/svelte';
	import { Select } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import {
		fieldFocus,
		fieldOpen,
		fieldSize,
		type FieldSize,
		listSurface,
	} from '../../utils/field.js';

	let {
		value = $bindable(''),
		options,
		placeholder = 'Select…',
		ariaLabel,
		id,
		size = 'default',
		disabled = false,
		onValueChange,
		...rest
	}: {
		value?: string;
		options: SelectOption[];
		placeholder?: string;
		ariaLabel?: string;
		/** The trigger's id, so a `<label for>` (a `Field`'s label) names it. */
		id?: string;
		/** The trigger's height, a field's and a button's. */
		size?: FieldSize;
		disabled?: boolean;
		/** A hook of the caller's own on the trigger, for its tests. */
		'data-testid'?: string;
		/** Fired after `value` changes. Bits UI's `Select.Root` has always had this; not passing it
		 *  through forced consumers to watch `value` from an `$effect` and assign state there, which
		 *  is the Svelte 5 anti-pattern — a side effect of picking an option belongs on the pick. */
		onValueChange?: (value: string) => void;
	} = $props();

	// An option may stand for "none of them" under an empty value ('Any class'): it is chosen like any other, so only a
	// value no option holds shows the placeholder, muted.
	const chosen = $derived(options.find((o) => o.value === value));

	// The trigger is named by its label AND the value it shows ('Sort by Created'): a name that left the value on screen
	// out would hide the choice from a screen reader and fail WCAG 2.5.3 for a voice user who says what they see.
	// The trigger is `relative`, so that label, set visually hidden, is laid out in it: against a far ancestor it would
	// lengthen whatever clips the page, which a focus could then scroll.
	const uid = $props.id();
</script>

<Select.Root type="single" bind:value items={options} {disabled} {onValueChange}>
	<Select.Trigger
		{id}
		aria-labelledby={ariaLabel ? `${uid}-label ${uid}-value` : undefined}
		data-slot="select-trigger"
		{...rest}
		class={cn(
			listSurface,
			fieldFocus,
			fieldOpen,
			fieldSize[size],
			'relative inline-flex max-w-full min-w-30 items-center justify-between gap-2',
			size === 'xs' ? 'text-xs' : 'text-sm',
		)}
	>
		{#if ariaLabel}<span id="{uid}-label" class="sr-only">{ariaLabel}</span>{/if}
		<span
			id="{uid}-value"
			class={['min-w-0 truncate text-start', chosen === undefined && 'text-muted-foreground']}
			title={chosen?.label}>{chosen?.label ?? placeholder}</span
		>
		<ChevronDown size={13} class="shrink-0 opacity-60" />
	</Select.Trigger>
	<Select.Portal>
		<Select.Content
			sideOffset={4}
			collisionPadding={8}
			data-slot="select-content"
			class="bg-popover text-popover-foreground shadow-float z-50 max-h-64 min-w-(--bits-floating-anchor-width) overflow-y-auto rounded-lg p-1"
		>
			<Select.Viewport>
				{#each options as o (o.value)}
					<Select.Item
						value={o.value}
						label={o.label}
						disabled={o.disabled}
						aria-disabled={o.disabled ? 'true' : undefined}
						class="data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[selected]:text-foreground flex cursor-default items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-sm select-none data-[disabled]:opacity-40"
					>
						{#snippet children({ selected }: { selected: boolean })}
							<span>{o.label}</span>
							{#if selected}<Check size={13} />{/if}
						{/snippet}
					</Select.Item>
				{/each}
			</Select.Viewport>
		</Select.Content>
	</Select.Portal>
</Select.Root>
