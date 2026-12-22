<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import CircleAlert from '@lucide/svelte/icons/circle-alert';
	import * as Alert from './index.js';

	const { Story } = defineMeta({ title: 'Components/Alert', tags: ['autodocs'] });

	const VARIANTS = ['info', 'success', 'warning', 'destructive'] as const;
</script>

<Story name="Every variant">
	<div class="flex w-96 flex-col gap-3">
		{#each VARIANTS as variant (variant)}
			<Alert.Root {variant}>
				<Alert.Title>{variant === 'info' ? 'An' : 'A'} {variant} message</Alert.Title>
				<Alert.Description>What happened, and what to do next.</Alert.Description>
			</Alert.Root>
		{/each}
	</div>
</Story>

<Story name="With an icon">
	<div class="w-96">
		<Alert.Root variant="warning">
			<CircleAlert aria-hidden="true" />
			<Alert.Title>Unsaved changes</Alert.Title>
			<Alert.Description>Leaving now discards the draft.</Alert.Description>
		</Alert.Root>
	</div>
</Story>

<Story name="Small, one line">
	<div class="flex w-96 flex-col gap-2">
		{#each VARIANTS as variant (variant)}
			<Alert.Root {variant} size="sm">
				<Alert.Title>The save was refused: the name is taken.</Alert.Title>
			</Alert.Root>
		{/each}
	</div>
</Story>

<Story name="Dismissible">
	<div class="w-96">
		<Alert.Root variant="success" dismissible dismissLabel="Dismiss the message">
			<Alert.Title>Saved</Alert.Title>
			<Alert.Description>The change is in the next version.</Alert.Description>
		</Alert.Root>
	</div>
</Story>

<Story name="The outcome of an action">
	<div class="w-96">
		<Alert.Root variant="destructive" size="sm" live="assertive">
			<Alert.Title>The save was refused: the name is taken.</Alert.Title>
		</Alert.Root>
	</div>
</Story>
