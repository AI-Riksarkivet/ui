<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { ActivityCenter, type ActivityEntry } from './index.js';

	const { Story } = defineMeta({ title: 'Components/ActivityCenter', tags: ['autodocs'] });

	interface Entry extends ActivityEntry {
		who?: string;
	}

	const HOUR = 60 * 60 * 1000;
	const now = Date.now();
	const ENTRIES: Entry[] = [
		{
			id: '5',
			label: 'Invited a member to Harbour letters',
			who: 'greta@example.org',
			at: now - 0.1 * HOUR,
			outcome: 'succeeded',
		},
		{
			id: '4',
			label: 'Renamed Maps to Sea charts',
			at: now - 0.4 * HOUR,
			outcome: 'failed',
			outcomeText: 'Failed (HTTP 409)',
			detail: 'Another list has that name already.',
		},
		{ id: '3', label: 'Shared Sea charts', at: now - 0.5 * HOUR, outcome: 'unconfirmed' },
		{ id: '2', label: 'Made the list Maps', at: now - 26 * HOUR, outcome: 'succeeded' },
		{ id: '1', label: 'Made the list Letters', at: now - 75 * HOUR, outcome: 'succeeded' },
	];
</script>

<script lang="ts">
	let entries = $state.raw(ENTRIES);
	let unread = $state(3);
</script>

<!-- Press the bell: the list opens under it, and what was new counts as seen. -->
<Story name="With entries" asChild>
	<div class="flex h-[30rem] w-[28rem] justify-end">
		<ActivityCenter
			{entries}
			{unread}
			description="Your changes in this tab"
			onopen={() => (unread = 0)}
			onclear={() => (entries = [])}
		>
			{#snippet about(entry)}
				{#if entry.who}<p class="text-muted-foreground text-xs">{entry.who}</p>{/if}
			{/snippet}
		</ActivityCenter>
	</div>
</Story>

<Story name="Nothing yet, and many new" asChild>
	<div class="flex h-48 w-[28rem] justify-end gap-4">
		<ActivityCenter entries={[]} onclear={() => {}} />
		<ActivityCenter entries={ENTRIES} unread={120} />
	</div>
</Story>
