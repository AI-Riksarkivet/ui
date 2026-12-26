<script lang="ts">
	// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
	// package), re-skinned to this package's tokens. It is Bits UI's Command, which owns the keys, the filtering and the
	// ARIA listbox; the parts read the count of visible rows from here for the search field's live region. A caller
	// whose rows come from a search of its own passes `shouldFilter={false}` and gives only the rows that matched.
	import { Command as CommandPrimitive, computeCommandScore } from 'bits-ui';
	import { tick } from 'svelte';
	import { cn } from '../../utils/cn.js';
	import { setCommand } from './context.js';
	import { rankCommandMatch } from './score.js';
	import { commandFrame } from './variants.js';

	let {
		children,
		ref = $bindable(null),
		value = $bindable(''),
		noun = { one: 'result', other: 'results' },
		filter = (item: string, search: string, keywords?: string[]) =>
			rankCommandMatch(computeCommandScore(item, search, keywords), item, search),
		shouldFilter = true,
		class: classProp,
		...rest
	}: Omit<CommandPrimitive.RootProps, 'value' | 'onStateChange'> & {
		value?: string;
		/** What a row is, singular and plural, for the count the live region says. */
		noun?: { one: string; other: string };
	} = $props();

	let resultCount = $state(0);
	let search = $state('');
	let placeholder = $state.raw<HTMLElement | null>(null);

	/** A caller that searches itself takes rows away as the search narrows, the marked one among them, and Bits UI then
	 *  marks none (it looks for the row by its value where it holds its id), so Enter would run nothing. The first row
	 *  left is marked here, unless a row shown is. */
	async function markFirst(): Promise<void> {
		await tick();
		const rows = [
			...(ref?.querySelectorAll<HTMLElement>(
				'[data-slot="command-item"]:not([aria-disabled="true"])',
			) ?? []),
		];
		if (rows.some((row) => row.dataset['value'] === value)) return;
		value = rows[0]?.dataset['value'] ?? '';
	}

	setCommand({
		get resultCount() {
			return resultCount;
		},
		get search() {
			return search;
		},
		get noun() {
			return noun;
		},
		get placeholder() {
			return placeholder;
		},
		stand(element) {
			placeholder = element;
			return () => {
				if (placeholder === element) placeholder = null;
			};
		},
	});
</script>

<CommandPrimitive.Root
	bind:ref
	bind:value
	{filter}
	{shouldFilter}
	onStateChange={(state) => {
		resultCount = state.filtered.count;
		search = state.search;
		if (!shouldFilter) void markFirst();
	}}
	data-slot="command"
	class={cn(commandFrame().body(), classProp)}
	{...rest}
>
	{@render children?.()}
</CommandPrimitive.Root>
