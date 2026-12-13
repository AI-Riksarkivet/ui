<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ClassMark from './class-mark.svelte';

	const { Story } = defineMeta({
		title: 'Components/ClassMark',
		component: ClassMark,
		tags: ['autodocs'],
		args: { colour: '#3cb44b' },
		argTypes: {
			colour: { control: 'color' },
			number: { control: 'number' },
			label: { control: 'text' },
		},
	});

	// Light, dark and mid colours, so the ink is seen flipping between black and white.
	const COLOURS = [
		'#e6194b',
		'#3cb44b',
		'#ffe119',
		'#4363d8',
		'#f58231',
		'#911eb4',
		'#46f0f0',
		'#000075',
		'#808080',
	];
</script>

<Story name="Mark">
	{#snippet template(args)}
		<ClassMark {...args} />
	{/snippet}
</Story>

<Story name="Every colour">
	{#snippet template()}
		<div class="flex flex-wrap items-center gap-2">
			{#each COLOURS as colour (colour)}
				<ClassMark {colour} />
			{/each}
		</div>
	{/snippet}
</Story>

<Story name="With a number">
	{#snippet template()}
		<div class="flex flex-wrap items-center gap-2">
			{#each COLOURS as colour, i (colour)}
				<ClassMark {colour} number={i + 1} />
			{/each}
			<ClassMark colour="#4363d8" number={128} />
		</div>
	{/snippet}
</Story>

<Story name="No class">
	{#snippet template()}
		<div class="flex items-center gap-2">
			<ClassMark />
			<ClassMark number={4} />
		</div>
	{/snippet}
</Story>

<Story name="Beside its name">
	{#snippet template()}
		<ul class="flex flex-col gap-1 text-sm">
			<li class="flex items-center gap-2"><ClassMark colour="#e6194b" />Signature</li>
			<li class="flex items-center gap-2">
				<ClassMark colour="#4363d8" number={2} />Seal, track 2
			</li>
			<li class="flex items-center gap-2"><ClassMark />No class</li>
		</ul>
	{/snippet}
</Story>

<Story name="Labelled, standing alone">
	{#snippet template()}
		<ClassMark colour="#911eb4" number={3} label="Stamp, track 3" />
	{/snippet}
</Story>
