<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. The search field: a magnifier, the input, an optional key
	// cap, and a polite live region that says how many rows match once typing settles, not at every keystroke.
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '../../utils/cn.js';
	import { getCommand } from './context.js';
	import { resultsSpoken } from './score.js';
	import { commandFrame } from './variants.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		placeholder = 'Search…',
		hint,
		class: classProp,
		...rest
	}: CommandPrimitive.InputProps & {
		/** A key cap at the end of the field, such as `Esc`. */
		hint?: string;
	} = $props();

	const command = getCommand();
	const styles = commandFrame();
	let spoken = $state('');

	$effect(() => {
		const count = command.resultCount;
		const noun = command.noun;
		const timer = setTimeout(() => (spoken = resultsSpoken(count, noun)), 400);
		return () => clearTimeout(timer);
	});
</script>

<div data-slot="command-input-wrapper" class={styles.inputWrap()}>
	<svg viewBox="0 0 16 16" fill="none" aria-hidden="true" class={styles.inputIcon()}>
		<circle cx="7.2" cy="7.2" r="4.2" stroke="currentColor" stroke-width="1.4" />
		<path d="m10.4 10.4 3 3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
	</svg>
	<CommandPrimitive.Input
		bind:ref
		bind:value
		data-slot="command-input"
		{placeholder}
		class={cn(styles.input(), classProp)}
		{...rest}
	/>
	{#if hint}
		<kbd aria-hidden="true" class={styles.kbd()}>{hint}</kbd>
	{/if}
	<span role="status" aria-live="polite" class="sr-only">{spoken}</span>
</div>
