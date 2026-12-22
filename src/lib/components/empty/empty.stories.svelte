<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Inbox from '@lucide/svelte/icons/inbox';
	import CircleAlert from '@lucide/svelte/icons/circle-alert';
	import { Button } from '../button/index.js';
	import * as Empty from './index.js';

	const { Story } = defineMeta({ title: 'Components/Empty', tags: ['autodocs'] });
	const VARIANTS = ['default', 'outline', 'card'] as const;
	const TONES = ['neutral', 'primary', 'success', 'warning', 'destructive'] as const;
</script>

<Story name="Every variant">
	<div class="grid w-[48rem] grid-cols-3 gap-4">
		{#each VARIANTS as variant (variant)}
			<Empty.Root {variant}>
				<Empty.Header>
					<Empty.Media variant="icon"><Inbox /></Empty.Media>
					<Empty.Title>No items yet</Empty.Title>
					<Empty.Description>Create one to see it here.</Empty.Description>
				</Empty.Header>
				<Empty.Content><Button size="sm">Create</Button></Empty.Content>
			</Empty.Root>
		{/each}
	</div>
</Story>

<Story name="Every tone">
	<div class="flex gap-6">
		{#each TONES as tone (tone)}
			<Empty.Media variant="icon" {tone}><CircleAlert /></Empty.Media>
		{/each}
	</div>
</Story>

<Story name="Small, left-aligned">
	<div class="w-80">
		<Empty.Root size="sm" align="start">
			<Empty.Description>Nothing matches the filter.</Empty.Description>
		</Empty.Root>
	</div>
</Story>

<Story name="Horizontal">
	<div class="w-[40rem]">
		<Empty.Root layout="horizontal" variant="card" size="sm">
			<Empty.Header>
				<Empty.Title>No members</Empty.Title>
				<Empty.Description>Invite someone to share the project.</Empty.Description>
			</Empty.Header>
			<Empty.Content><Button size="sm" variant="secondary">Invite</Button></Empty.Content>
		</Empty.Root>
	</div>
</Story>
