<script lang="ts">
	// A host for the toggle group's tests: a choice of two, owned here as an app would own it.
	import * as ToggleGroup from '../../src/lib/components/toggle-group/index.js';

	let { onValueChange }: { onValueChange: (value: string) => void } = $props();
	let value = $state('gallery');
</script>

<ToggleGroup.Root label="Show as" bind:value {onValueChange}>
	<ToggleGroup.Item value="gallery">Gallery</ToggleGroup.Item>
	<ToggleGroup.Item value="list">List</ToggleGroup.Item>
</ToggleGroup.Root>
