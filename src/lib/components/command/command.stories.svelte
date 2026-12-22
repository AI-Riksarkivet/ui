<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { FileText, Search, Settings } from '@lucide/svelte';
	import { buttonVariants } from '../button/index.js';
	import * as Command from './index.js';

	const { Story } = defineMeta({ title: 'Components/Command', tags: ['autodocs'] });
</script>

<script lang="ts">
	let open = $state(false);
</script>

{#snippet rows()}
	<Command.Input placeholder="Search pages and actions…" hint="Esc" />
	<Command.Empty>Nothing matches.</Command.Empty>
	<Command.List>
		<Command.Group heading="Pages">
			<Command.LinkItem value="Overview" href="#overview"><FileText />Overview</Command.LinkItem>
			<Command.LinkItem value="Settings" href="#settings"><Settings />Settings</Command.LinkItem>
		</Command.Group>
		<Command.Separator />
		<Command.Group heading="Actions">
			<Command.Item value="Search everything" keywords="find look">
				<Search />Search everything
				<Command.Shortcut>⌘F</Command.Shortcut>
			</Command.Item>
			<Command.Item value="Archived" disabled>Archived (none)</Command.Item>
		</Command.Group>
	</Command.List>
{/snippet}

<!-- Inline: the search filters the rows as typed, exact and prefix matches first. -->
<Story name="Default">
	<Command.Root
		class="bg-popover w-96 overflow-hidden rounded-lg border"
		noun={{ one: 'row', other: 'rows' }}
	>
		{@render rows()}
	</Command.Root>
</Story>

<!-- A caller searching itself: `shouldFilter={false}`, the loading line while its answer is out. -->
<Story name="Loading">
	<Command.Root class="bg-popover w-96 overflow-hidden rounded-lg border" shouldFilter={false}>
		<Command.Input placeholder="Search tables…" value="ord" />
		<Command.Loading>Searching…</Command.Loading>
		<Command.List></Command.List>
	</Command.Root>
</Story>

<Story name="Empty">
	<Command.Root class="bg-popover w-96 overflow-hidden rounded-lg border" shouldFilter={false}>
		<Command.Input placeholder="Search tables…" value="zzz" />
		<Command.Empty>No table matches.</Command.Empty>
		<Command.List></Command.List>
	</Command.Root>
</Story>

<!-- The palette: the dialog, opened from a button (an app binds its own key to `open`). -->
<Story name="Palette">
	<button
		type="button"
		class={buttonVariants({ variant: 'secondary' })}
		onclick={() => (open = true)}
	>
		Open the palette
	</button>
	<Command.Dialog bind:open label="Go to" description="Search pages and actions.">
		{@render rows()}
	</Command.Dialog>
</Story>

<Story name="Palette open" tags={['!autodocs']}>
	<Command.Dialog open label="Go to" description="Search pages and actions.">
		{@render rows()}
	</Command.Dialog>
</Story>
