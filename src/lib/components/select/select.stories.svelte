<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button } from '../button/index.js';
	import { Input } from '../input/index.js';
	import Select from './select.svelte';

	const { Story } = defineMeta({
		title: 'Components/Select',
		component: Select,
		tags: ['autodocs'],
		args: {
			ariaLabel: 'Sort by',
			placeholder: 'Sort by…',
			options: [
				{ value: 'name', label: 'Name' },
				{ value: 'created', label: 'Created' },
				{ value: 'size', label: 'Size' },
				{ value: 'owner', label: 'Owner', disabled: true },
			],
		},
	});
</script>

<Story name="Placeholder" />

<Story name="Chosen" args={{ value: 'created' }} />

<Story name="Disabled" args={{ disabled: true, value: 'name' }} />

<!-- A value longer than its place is cut inside the field, whole in its tooltip and in the list. -->
<Story
	name="A long value"
	args={{
		value: 'long',
		options: [
			{
				value: 'long',
				label: 'Letters from the harbour office to the county governor, 1840 to 1861',
			},
			{ value: 'short', label: 'Maps' },
		],
	}}
>
	{#snippet template(args)}
		<div class="flex w-72 flex-col"><Select {...args} /></div>
	{/snippet}
</Story>

<!-- One line of a toolbar: a field, a select and a button of one height. -->
<Story name="Small, in a toolbar" args={{ size: 'sm', value: 'name' }}>
	{#snippet template(args)}
		<div class="flex items-center gap-1.5">
			<Select {...args} />
			<Input size="sm" placeholder="Search" aria-label="Search" class="w-64" />
			<Button size="sm">Search</Button>
		</div>
	{/snippet}
</Story>
