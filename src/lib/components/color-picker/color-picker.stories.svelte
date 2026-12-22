<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button } from '../button/index.js';
	import ColorPanel from './color-panel.svelte';
	import ColorPicker from './color-picker.svelte';

	const { Story } = defineMeta({ title: 'Components/ColorPicker', tags: ['autodocs'] });

	const CLASSES = [
		{ value: '#e6550d', label: 'letter' },
		{ value: '#3182bd', label: 'map' },
		{ value: '#31a354', label: 'figure' },
		{ value: '#c51b8a', label: 'caption' },
		{ value: '#8c6d31', label: 'stamp' },
		{ value: '#756bb1', label: 'seal' },
		{ value: '#17becf', label: 'margin' },
	];
</script>

<script lang="ts">
	let panel = $state('#3182bd');
	let see = $state({ value: '#31a354', alpha: 0.6 });
	let classes = $state(CLASSES.slice(0, 4).map((one) => ({ ...one })));
	let opened = $state({ value: '#c51b8a', alpha: 0.8 });
	let together = $state('');
</script>

<Story name="Panel">
	<ColorPanel class="w-54" label="Colour of map" swatches={CLASSES} bind:value={panel} />
</Story>

<Story name="Panel with an opacity">
	<ColorPanel
		class="w-54"
		label="Colour of figure"
		swatches={CLASSES}
		bind:value={see.value}
		bind:alpha={see.alpha}
	/>
</Story>

<Story name="Squares in a list">
	<ul class="grid w-56 gap-0.5 text-sm">
		{#each classes as one (one.label)}
			<li class="flex items-center gap-2">
				<ColorPicker label="Colour of {one.label}" swatches={CLASSES} bind:value={one.value} />
				{one.label}
			</li>
		{/each}
	</ul>
</Story>

<!-- Three things of three colours, which a choice gives one. -->
<Story name="A square of several colours">
	<ColorPicker
		label="Colour of what is accepted"
		swatches={CLASSES}
		mix={CLASSES.slice(0, 3).map((one) => one.value)}
		bind:value={together}
	/>
</Story>

<Story name="Disabled">
	<ColorPicker label="Colour of letter" value="#e6550d" disabled />
</Story>

<Story name="Opened" tags={['!autodocs']}>
	<ColorPicker
		open
		label="Colour of caption"
		swatches={CLASSES}
		bind:value={opened.value}
		bind:alpha={opened.alpha}
	>
		<Button variant="secondary" size="xs" onclick={() => (opened = { value: '#c51b8a', alpha: 1 })}>
			Use its own colour
		</Button>
	</ColorPicker>
</Story>
