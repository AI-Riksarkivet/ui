<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Input from './input.svelte';

	const { Story } = defineMeta({
		title: 'Components/Input',
		component: Input,
		tags: ['autodocs'],
		args: { placeholder: 'Type here', 'aria-label': 'Example' },
	});
</script>

<Story name="Default" />

<Story name="With a value" args={{ value: 'A written value' }} />

<Story name="Invalid" args={{ 'aria-invalid': true, value: 'not-an-email' }} />

<Story name="Disabled" args={{ disabled: true }} />

<!-- The buttons' heights: what stands on one line takes one size. -->
<Story name="Sizes">
	<div class="flex items-center gap-2">
		<Input
			size="xs"
			placeholder="xs, in a table's head"
			aria-label="An extra small field"
			class="w-48"
		/>
		<Input size="sm" placeholder="sm, in a toolbar" aria-label="A small field" class="w-48" />
		<Input placeholder="default, in a form" aria-label="A field" class="w-48" />
	</div>
</Story>

<!-- A file field: its button is the secondary button's tint at the field's compact height, the chosen file's name after it. -->
<Story
	name="A file"
	args={{ type: 'file', placeholder: undefined, 'aria-label': 'A file to upload' }}
/>
