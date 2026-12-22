<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import LayoutGrid from '@lucide/svelte/icons/layout-grid';
	import Rows3 from '@lucide/svelte/icons/rows-3';
	import EveryAppearance from '../../../../.storybook/every-appearance.svelte';
	import * as ToggleGroup from './index.js';

	const { Story } = defineMeta({ title: 'Components/ToggleGroup', tags: ['autodocs'] });
	const SIZES = ['sm', 'default'] as const;
</script>

<script lang="ts">
	let kind = $state('all');
	let shown = $state('gallery');
</script>

<Story name="Words">
	<div class="flex flex-col items-start gap-4">
		{#each SIZES as size (size)}
			<ToggleGroup.Root label="Kind, {size}" {size} bind:value={kind}>
				<ToggleGroup.Item value="all">All</ToggleGroup.Item>
				<ToggleGroup.Item value="pictures">Pictures</ToggleGroup.Item>
				<ToggleGroup.Item value="sound">Sound</ToggleGroup.Item>
				<ToggleGroup.Item value="film" disabled>Film</ToggleGroup.Item>
			</ToggleGroup.Root>
		{/each}
	</div>
</Story>

<Story name="Icons alone, each named">
	<ToggleGroup.Root label="Show as" bind:value={shown}>
		<ToggleGroup.Item value="gallery" aria-label="Gallery"><LayoutGrid /></ToggleGroup.Item>
		<ToggleGroup.Item value="list" aria-label="List"><Rows3 /></ToggleGroup.Item>
	</ToggleGroup.Root>
</Story>

<Story name="Disabled">
	<ToggleGroup.Root label="Order" value="plain" disabled>
		<ToggleGroup.Item value="plain">Plain order</ToggleGroup.Item>
		<ToggleGroup.Item value="sampling">Sampling order</ToggleGroup.Item>
	</ToggleGroup.Root>
</Story>

<Story name="Every theme and mode">
	<EveryAppearance>
		<ToggleGroup.Root label="Show as" value="gallery">
			<ToggleGroup.Item value="gallery"><LayoutGrid /> Gallery</ToggleGroup.Item>
			<ToggleGroup.Item value="list"><Rows3 /> List</ToggleGroup.Item>
		</ToggleGroup.Root>
	</EveryAppearance>
</Story>
