<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Input from '../input/input.svelte';
	import Switch from '../switch/switch.svelte';
	import Select from '../select/select.svelte';
	import * as Field from './index.js';

	const { Story } = defineMeta({ title: 'Components/Field', tags: ['autodocs'] });
</script>

<Story name="Stacked">
	<div class="w-80">
		<Field.Root label="Name" description="Shown to everyone who can read the project.">
			{#snippet children(control)}<Input {...control} />{/snippet}
		</Field.Root>
	</div>
</Story>

<Story name="With an error">
	<div class="w-80">
		<Field.Root label="Name" description="Letters, digits and dashes." error="The name is taken.">
			{#snippet children(control)}<Input {...control} value="sales" />{/snippet}
		</Field.Root>
	</div>
</Story>

<Story name="Inline">
	<div class="w-80">
		<Field.Root label="Notify me" inline>
			{#snippet children(control)}<Switch {...control} />{/snippet}
		</Field.Root>
	</div>
</Story>

<Story name="A set of fields">
	<div class="w-[32rem]">
		<Field.Set>
			<Field.Legend>Where it lives</Field.Legend>
			<Field.Group>
				<Field.Root label="Namespace">
					{#snippet children(control)}<Input {...control} />{/snippet}
				</Field.Root>
				<Field.Root label="Table" required error={['A name is needed.']}>
					{#snippet children(control)}<Input {...control} />{/snippet}
				</Field.Root>
			</Field.Group>
		</Field.Set>
	</div>
</Story>

<Story name="A select in a field">
	<div class="w-80">
		<Field.Root label="Version" description="The version the tag names.">
			{#snippet children(control)}
				<Select
					id={control.id}
					options={[
						{ value: '3', label: 'v3' },
						{ value: '2', label: 'v2' },
					]}
				/>
			{/snippet}
		</Field.Root>
	</div>
</Story>
