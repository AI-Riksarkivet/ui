<script lang="ts">
	// A host for the command's tests: a caller that searches itself, whose rows arrive after its search is typed.
	import * as Command from '../../src/lib/components/command/index.js';

	let {
		rows,
		onselect,
		reading = false,
	}: { rows: string[]; onselect: (row: string) => void; reading?: boolean } = $props();
</script>

<Command.Root shouldFilter={false} label="Find a table" noun={{ one: 'table', other: 'tables' }}>
	<Command.Input placeholder="Search tables…" />
	{#if reading}
		<Command.Loading>Reading the tables…</Command.Loading>
	{:else}
		<Command.Empty />
	{/if}
	<Command.List>
		{#each rows as row (row)}
			<Command.Item value={row} onSelect={() => onselect(row)}>{row}</Command.Item>
		{/each}
	</Command.List>
</Command.Root>
