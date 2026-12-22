<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import EveryAppearance from '../../../../.storybook/every-appearance.svelte';
	import { Button } from '../button/index.js';
	import StateStrip from './state-strip.svelte';
	import type { StateStripItem } from './strip.js';

	const ITEMS: StateStripItem[] = [
		{ value: 'new', label: 'New', count: 128 },
		{ value: 'in_progress', label: 'In progress', count: 42 },
		{ value: 'in_review', label: 'In review', count: 17 },
		{ value: 'done', label: 'Done', count: 311 },
		{ value: 'skipped', label: 'Skipped', count: 6 },
	];

	const { Story } = defineMeta({
		title: 'Components/StateStrip',
		component: StateStrip,
		tags: ['autodocs'],
		args: { label: 'Filter by state', items: ITEMS },
		argTypes: { multiple: { control: 'boolean' } },
	});
</script>

<script lang="ts">
	let items = $state(ITEMS.map((i) => ({ ...i })));

	/** Work moves on: one item from each state to the next, as a list read again would show. */
	function advance(): void {
		items = items.map((item, i) => {
			const prev = items[i - 1];
			const gain = prev && prev.count > 0 ? 1 : 0;
			const loss = i < items.length - 1 && item.count > 0 ? 1 : 0;
			return { ...item, count: item.count + gain - loss };
		});
	}
</script>

<Story name="None pressed" />

<Story name="Some pressed" args={{ pressed: ['in_progress', 'in_review'] }} />

<Story name="One at a time" args={{ multiple: false, pressed: ['done'] }} />

<Story
	name="Two states, one empty"
	args={{
		items: [
			{ value: 'open', label: 'Open', count: 3 },
			{ value: 'closed', label: 'Closed', count: 0 },
		],
	}}
/>

<Story name="Without the bar" args={{ bar: false, multiple: false }} />

<!-- One line of a toolbar, each state in the tone its rows are marked with. -->
<Story
	name="Compact, in the rows' tones"
	args={{
		size: 'sm',
		pressed: ['in_review'],
		items: [
			{ value: 'new', label: 'New', count: 128, tone: 'neutral' },
			{ value: 'in_progress', label: 'In progress', count: 42, tone: 'accent' },
			{ value: 'in_review', label: 'In review', count: 17, tone: 'warning' },
			{ value: 'done', label: 'Done', count: 311, tone: 'success' },
		],
	}}
/>

<Story name="Nothing counted" args={{ items: ITEMS.map((i) => ({ ...i, count: 0 })) }} />

<Story name="Capped at 99+" args={{ format: (n: number) => (n > 99 ? '99+' : String(n)) }} />

<!-- The counts roll to their new values (they stand still under reduced motion). -->
<Story name="Counts change">
	{#snippet template(args)}
		<div class="flex flex-col items-start gap-3">
			<StateStrip {...args} {items} />
			<Button variant="secondary" size="sm" onclick={advance}>Move work on</Button>
		</div>
	{/snippet}
</Story>

<Story name="Every theme and mode">
	{#snippet template(args)}
		<EveryAppearance>
			<StateStrip {...args} pressed={['in_review']} />
		</EveryAppearance>
	{/snippet}
</Story>
