<script lang="ts">
	// A popover beside a button, a field and a plain text, for what has the focus once it is closed.
	import * as Popover from '../../src/lib/components/popover/index.js';
</script>

<Popover.Root>
	<Popover.Trigger>Filters</Popover.Trigger>
	<Popover.Content><input aria-label="Least" /></Popover.Content>
</Popover.Root>
<button>Run</button>
<input aria-label="Search" />
<p>Three rows</p>
