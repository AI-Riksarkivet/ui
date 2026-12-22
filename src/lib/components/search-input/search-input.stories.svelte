<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import EveryAppearance from '../../../../.storybook/every-appearance.svelte';
	import SearchInput from './search-input.svelte';

	const { Story } = defineMeta({
		title: 'Components/SearchInput',
		component: SearchInput,
		tags: ['autodocs'],
		args: { label: 'Search the collections' },
	});
</script>

<Story name="Empty" />

<Story name="With a search to clear" args={{ value: 'harbour' }} />

<Story name="Its own placeholder" args={{ placeholder: 'Name or id' }} />

<Story name="Disabled" args={{ disabled: true }} />

<Story name="Every theme and mode">
	<EveryAppearance>
		<SearchInput label="Search the collections" value="harbour" />
	</EveryAppearance>
</Story>
