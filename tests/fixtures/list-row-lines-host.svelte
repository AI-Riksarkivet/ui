<script lang="ts">
	// A host for the list row tests: a row whose secondary text is a snippet of several lines, each carrying an
	// attribute of the caller's own.
	import { ListRow } from '../../src/lib/components/list-row/index.js';

	let { lines }: { lines: { key: string; text: string }[] } = $props();
</script>

<ListRow label="Map of the parish">
	{#snippet description()}
		{#each lines as line (line.key)}
			<span data-line={line.key}>{line.text}</span>
		{/each}
	{/snippet}
</ListRow>
