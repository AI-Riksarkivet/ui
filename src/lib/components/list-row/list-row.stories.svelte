<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { FileText, Image } from '@lucide/svelte';
	import { Badge } from '../badge/index.js';
	import ListRow from './list-row.svelte';

	const { Story } = defineMeta({
		title: 'Components/ListRow',
		component: ListRow,
		tags: ['autodocs'],
		args: {
			label: 'Letter to the county governor',
			description: 'Four pages, 1843',
			selected: false,
			selection: 'current',
		},
		argTypes: {
			selected: { control: 'boolean' },
			selection: { control: 'select', options: ['current', 'pressed', 'option'] },
			disabled: { control: 'boolean' },
			unnamed: { control: 'boolean' },
		},
	});

	const ITEMS = [
		{
			id: 'a',
			label: 'Letter to the county governor',
			description: 'Four pages, 1843',
			kind: 'text',
		},
		{ id: 'b', label: 'Map of the parish', description: 'One sheet, 1790', kind: 'image' },
		{ id: 'c', label: 'Estate inventory', description: 'Twelve pages, 1812', kind: 'text' },
		{
			id: 'd',
			label: 'A long title that runs on past the width of the list and is cut with an ellipsis',
			description: 'And a description that is just as long and is cut the same way at the end',
			kind: 'text',
		},
	] as const;
</script>

<script lang="ts">
	let current = $state('b');
	let chosen = $state<string[]>(['a', 'c']);
	let active = $state('a');

	function choose(id: string, event: MouseEvent) {
		if (event.shiftKey || event.metaKey || event.ctrlKey) {
			chosen = chosen.includes(id) ? chosen.filter((c) => c !== id) : [...chosen, id];
		} else {
			chosen = [id];
		}
	}
</script>

{#snippet icon(kind: 'text' | 'image')}
	{#if kind === 'image'}<Image class="size-4" />{:else}<FileText class="size-4" />{/if}
{/snippet}

{#snippet lines(place: string, made: string)}
	<span class="font-mono tabular-nums" title="pages and year">{place}</span>
	<span>{made}</span>
{/snippet}

<Story name="At rest">
	{#snippet template(args)}
		<div class="w-96"><ListRow {...args} /></div>
	{/snippet}
</Story>

<Story name="Selected" args={{ selected: true }}>
	{#snippet template(args)}
		<div class="w-96"><ListRow {...args} /></div>
	{/snippet}
</Story>

<Story name="Disabled" args={{ disabled: true }}>
	{#snippet template(args)}
		<div class="w-96"><ListRow {...args} /></div>
	{/snippet}
</Story>

<!-- An item with no name of its own: the label says what it is instead, in the secondary text's colour. -->
<Story name="Unnamed item" args={{ label: 'No title yet', unnamed: true }}>
	{#snippet template(args)}
		<div class="w-96"><ListRow {...args} /></div>
	{/snippet}
</Story>

<!-- Several lines of secondary text, given as a snippet: each top-level element is a line, cut on its own, with the
     caller's own attributes (a title, a monospaced figure). The second row is unnamed and selected. -->
<Story name="Several secondary lines">
	<ul class="w-96">
		<li>
			<ListRow label="Letter to the county governor" selection="pressed" selected={false}>
				{#snippet leading()}{@render icon('text')}{/snippet}
				{#snippet description()}{@render lines(
						'4 pp · 1843',
						'Written in the parish of the estate, copied twice and kept with the court records',
					)}{/snippet}
			</ListRow>
		</li>
		<li>
			<ListRow label="No title yet" unnamed selection="pressed" selected>
				{#snippet leading()}{@render icon('image')}{/snippet}
				{#snippet description()}{@render lines('1 sheet · 1790', 'Map of the parish')}{/snippet}
			</ListRow>
		</li>
	</ul>
</Story>

<!-- A plain list where one row is the one shown: `aria-current` on it. -->
<Story name="One current row">
	<ul class="w-96">
		{#each ITEMS as item (item.id)}
			<li>
				<ListRow
					label={item.label}
					description={item.description}
					selected={current === item.id}
					onclick={() => (current = item.id)}
				>
					{#snippet leading()}{@render icon(item.kind)}{/snippet}
					{#snippet trailing()}<Badge variant="secondary">{item.kind}</Badge>{/snippet}
				</ListRow>
			</li>
		{/each}
	</ul>
</Story>

<!-- A plain list where several rows may be chosen: each a toggle (`aria-pressed`); Shift, Ctrl or Meta adds a row,
     a plain click chooses it alone. -->
<Story name="Several chosen">
	<ul class="w-96">
		{#each ITEMS as item (item.id)}
			<li>
				<ListRow
					label={item.label}
					description={item.description}
					selection="pressed"
					selected={chosen.includes(item.id)}
					onclick={(event) => choose(item.id, event)}
				>
					{#snippet leading()}{@render icon(item.kind)}{/snippet}
					{#snippet trailing()}{item.description.split(',')[0]}{/snippet}
				</ListRow>
			</li>
		{/each}
	</ul>
</Story>

<!-- Options of a listbox the caller renders, which owns the keys (here a roving tabindex): `aria-selected`. -->
<Story name="Options of a listbox">
	<div role="listbox" aria-label="Documents" aria-multiselectable="true" class="w-96">
		{#each ITEMS as item (item.id)}
			<ListRow
				label={item.label}
				description={item.description}
				selection="option"
				selected={chosen.includes(item.id)}
				tabindex={active === item.id ? 0 : -1}
				onclick={(event) => {
					active = item.id;
					choose(item.id, event);
				}}
			>
				{#snippet leading()}{@render icon(item.kind)}{/snippet}
			</ListRow>
		{/each}
	</div>
</Story>

<!-- The caller sets the height (a virtualized list's fixed row height), and a row with no description. -->
<Story name="Fixed height, label only">
	<div class="w-96">
		{#each ITEMS as item (item.id)}
			<ListRow
				label={item.label}
				class="h-8 py-0"
				selected={current === item.id}
				onclick={() => (current = item.id)}
			/>
		{/each}
	</div>
</Story>
