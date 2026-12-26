<script lang="ts">
	// Adapted from Baby UI's `number-input` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in
	// this package), built on this package's own field. A number that is typed, or moved by a step: with the arrow keys,
	// or with the two buttons at the field's end, held to go on. The browser's own number field reads it, steps it, holds
	// it to its limits and checks it with its form. Its own small arrows are gone, and with them the step it takes when a
	// page is scrolled with the pointer over the field.
	import MinusIcon from '@lucide/svelte/icons/minus';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from '../../utils/cn.js';
	import type { FieldSize } from '../../utils/field.js';
	import { Input } from '../input/index.js';

	let {
		ref = $bindable(null),
		value = $bindable(null),
		min,
		max,
		step = 1,
		size = 'default',
		disabled = false,
		class: className,
		...rest
	}: Omit<
		HTMLInputAttributes,
		'type' | 'value' | 'min' | 'max' | 'step' | 'size' | 'class' | 'files'
	> & {
		ref?: HTMLElement | null;
		/** Bindable; null while the field is empty. */
		value?: number | null;
		min?: number;
		max?: number;
		step?: number;
		/** The field's height, a button's. */
		size?: FieldSize;
		/** Sizes the whole field, its buttons included. */
		class?: string;
	} = $props();

	/** The room the two buttons leave the number, and their own size. */
	const LOOK = {
		xs: { field: 'pr-11', buttons: 'right-0.5', button: 'h-4.5 w-5 [&_svg]:size-3' },
		sm: { field: 'pr-13', buttons: 'right-0.5', button: 'h-5.5 w-6 [&_svg]:size-3.5' },
		default: { field: 'pr-14', buttons: 'right-1', button: 'size-6 [&_svg]:size-3.5' },
	} as const;

	/** A button held this long goes on, a step each time the shorter one passes. */
	const HELD_MS = 400;
	const EACH_MS = 60;
	let held: ReturnType<typeof setTimeout> | undefined;
	$effect(() => () => clearTimeout(held));

	/** One step, by the browser's own rules; whether it moved the number. */
	function stepped(way: 'stepUp' | 'stepDown'): boolean {
		const field = ref as HTMLInputElement;
		const before = field.value;
		field[way]();
		if (field.value === before) return false;
		field.dispatchEvent(new Event('input', { bubbles: true }));
		return true;
	}
	function hold(way: 'stepUp' | 'stepDown'): void {
		stepped(way);
		const again = (): void => {
			// A button that turned off at its limit is told of no pointer let go.
			if (stepped(way)) held = setTimeout(again, EACH_MS);
			else release();
		};
		held = setTimeout(again, HELD_MS);
	}
	function release(): void {
		if (held === undefined) return;
		clearTimeout(held);
		held = undefined;
		ref?.dispatchEvent(new Event('change', { bubbles: true }));
	}

	const ways = $derived([
		{
			way: 'stepDown',
			icon: MinusIcon,
			off: value !== null && min !== undefined && value <= min,
		},
		{
			way: 'stepUp',
			icon: PlusIcon,
			off: value !== null && max !== undefined && value >= max,
		},
	] as const);
</script>

<!-- The field first: a label round the whole is the field's, and not a button's. -->
<div data-slot="number-input" class={cn('relative w-28', className)}>
	<Input
		{...rest}
		{size}
		{min}
		{max}
		{step}
		{disabled}
		bind:ref
		bind:value
		type="number"
		class={cn(
			'[appearance:textfield] tabular-nums [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden',
			LOOK[size].field,
		)}
	/>
	<!-- The field is a spin button, which a screen reader steps by itself, as it does the browser's own: the buttons are
	     the pointer's, and with names of their own they would join the name of a label round the field. -->
	<div aria-hidden="true" class={cn('absolute top-1/2 flex -translate-y-1/2', LOOK[size].buttons)}>
		{#each ways as { way, icon: Icon, off } (way)}
			<!-- Out of the Tab order, since the arrow keys in the field do the same; a press leaves the focus in the field. -->
			<button
				type="button"
				tabindex="-1"
				data-step={way}
				disabled={disabled || off}
				class={cn(
					'text-muted-foreground hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 inline-flex items-center justify-center rounded-xs transition-colors duration-(--duration-fast)',
					LOOK[size].button,
				)}
				onmousedown={(e) => {
					e.preventDefault();
					ref?.focus();
				}}
				onpointerdown={(e) => {
					if (e.button === 0) hold(way);
				}}
				onpointerup={release}
				onpointerleave={release}
				onpointercancel={release}
				onclick={(e) => {
					// Pressed with no pointer, as speech control and a script do.
					if (e.detail === 0 && stepped(way))
						ref?.dispatchEvent(new Event('change', { bubbles: true }));
				}}
			>
				<Icon aria-hidden="true" />
			</button>
		{/each}
	</div>
</div>
