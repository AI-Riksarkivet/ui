<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Spinner from './spinner.svelte';

	const { Story } = defineMeta({ title: 'Components/Spinner', tags: ['autodocs'] });
	const SIZES = ['sm', 'default', 'lg', 'xl'] as const;
</script>

<Story name="Every size">
	<div class="flex items-center gap-6">
		{#each SIZES as size (size)}
			<Spinner {size} label="Loading results" />
		{/each}
	</div>
</Story>

<Story name="With its label shown">
	<Spinner label="Reading the members…" showLabel />
</Story>
