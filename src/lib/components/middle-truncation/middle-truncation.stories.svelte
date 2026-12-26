<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import EveryAppearance from '../../../../.storybook/every-appearance.svelte';
	import MiddleTruncation from './middle-truncation.svelte';

	const { Story } = defineMeta({
		title: 'Components/MiddleTruncation',
		component: MiddleTruncation,
		tags: ['autodocs'],
		args: { text: 'Account of the harbour dues 1663', class: 'w-40' },
	});
</script>

<Story name="A name whose end is a year" />

<Story name="Where it fits" args={{ class: 'w-72' }} />

<Story
	name="An id, one long word"
	args={{ text: 'fe00cd746463ad2c91b7', class: 'w-28 font-mono' }}
/>

<Story name="A short name" args={{ text: 'Harbour' }} />

<!-- Names that would read alike cut at their end are told apart by it. -->
<Story name="In a list" asChild>
	<ul class="flex w-44 flex-col gap-1">
		{#each ['Account of the harbour dues 1663', 'Account of the harbour dues 1664', 'Account of the harbour dues 1664 · page 2'] as text (text)}
			<li><MiddleTruncation {text} class="text-sm" /></li>
		{/each}
	</ul>
</Story>

<!-- What `scripts/layout.ts` measures: letters wide and narrow, a date, in boxes that hold the name and that do not, and
     in one that takes its width from the name. -->
<Story name="In every room" asChild>
	<ul class="flex flex-col gap-3 text-sm">
		{#each ['WWW MMMM WWWWWMMMM', 'illi little filigree lilt 1663', 'Harbour log 2026-12-01', 'fe00cd746463ad2c91b7', 'Harbour'] as text (text)}
			<li class="flex flex-col gap-1">
				{#each ['w-24', 'w-32', 'w-40', 'w-96', 'w-fit max-w-96'] as room (room)}
					<MiddleTruncation {text} class={['border', room]} />
				{/each}
			</li>
		{/each}
	</ul>
</Story>

<Story name="Every theme and mode" asChild>
	<EveryAppearance>
		<MiddleTruncation text="Account of the harbour dues 1663" class="w-40 text-sm" />
	</EveryAppearance>
</Story>
