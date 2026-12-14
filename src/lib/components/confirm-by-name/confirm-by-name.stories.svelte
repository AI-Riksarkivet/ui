<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button } from '../button/index.js';
	import ConfirmByName from './confirm-by-name.svelte';

	const { Story } = defineMeta({ title: 'Components/ConfirmByName', tags: ['autodocs'] });
</script>

<script lang="ts">
	let open = $state(false);
	let refusedOpen = $state(false);
</script>

<Story name="Closed, with its trigger">
	<Button variant="destructive" onclick={() => (open = true)}>Drop table</Button>
	<ConfirmByName
		bind:open
		title="Drop table sales"
		name="sales"
		actionLabel="Drop table"
		onconfirm={() => {
			open = false;
		}}
	>
		The table goes to the trash and can be brought back for 7 days.
	</ConfirmByName>
</Story>

<Story name="Open">
	<ConfirmByName
		open
		title="Drop column legacy_id"
		name="legacy_id"
		actionLabel="Drop column"
		onconfirm={() => {}}
	>
		A new version is written without the column; earlier versions keep it until they are cleaned up.
	</ConfirmByName>
</Story>

<Story name="Refused">
	<Button variant="destructive" onclick={() => (refusedOpen = true)}>Delete</Button>
	<ConfirmByName
		bind:open={refusedOpen}
		title="Delete the rows"
		name="sales"
		actionLabel="Delete rows"
		error="The table is protected."
		onconfirm={() => {}}
	>
		Every row the filter matches is deleted in a new version.
	</ConfirmByName>
</Story>
