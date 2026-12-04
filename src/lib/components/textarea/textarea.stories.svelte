<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Textarea } from './index.js';

	const { Story } = defineMeta({
		title: 'Components/Textarea',
		component: Textarea,
		tags: ['autodocs'],
	});
</script>

<Story
	name="Default"
	args={{ 'aria-label': 'Reason', placeholder: 'Say why the change is requested…' }}
/>

<!-- A field is named by its label whatever its state: a disabled one is still read out. -->
<Story
	name="Disabled"
	args={{ 'aria-label': 'Reason', disabled: true, value: 'A disabled textarea' }}
/>
