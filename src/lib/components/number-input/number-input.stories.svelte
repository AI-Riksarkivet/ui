<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import EveryAppearance from '../../../../.storybook/every-appearance.svelte';
	import NumberInput from './number-input.svelte';

	const { Story } = defineMeta({
		title: 'Components/NumberInput',
		component: NumberInput,
		tags: ['autodocs'],
		args: { 'aria-label': 'People per item', value: 3, min: 1, max: 5 },
	});
</script>

<Story name="Default" />

<Story name="At its limit" args={{ value: 5 }} />

<Story
	name="By a hundredth"
	args={{ 'aria-label': 'Threshold', value: 0.85, min: 0, max: 1, step: 0.01 }}
/>

<Story name="Empty" args={{ value: null, placeholder: 'Any' }} />

<Story name="Refused" args={{ value: 9, 'aria-invalid': true }} />

<Story name="Disabled" args={{ disabled: true }} />

<!-- Its name is the label's words alone (`scripts/layout.ts` asks the browser). -->
<Story name="In a label" asChild>
	<label class="flex items-center gap-2 text-sm">
		A claim lasts <NumberInput value={30} min={1} /> minutes
	</label>
</Story>

<!-- The buttons' heights: what stands on one line takes one size. -->
<Story name="Sizes" asChild>
	<div class="flex items-center gap-2">
		<NumberInput size="xs" value={3} aria-label="An extra small field" class="w-24" />
		<NumberInput size="sm" value={3} aria-label="A small field" />
		<NumberInput value={3} aria-label="A field" />
	</div>
</Story>

<Story name="Every theme and mode" asChild>
	<EveryAppearance>
		<NumberInput value={3} min={1} max={5} aria-label="People per item" />
	</EveryAppearance>
</Story>
