<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Select } from '../select/index.js';
	import { Dialog } from './index.js';

	const { Story } = defineMeta({
		title: 'Components/Dialog',
		tags: ['autodocs'],
	});
</script>

<!-- This package's Dialog.Trigger wraps Bits UI with `WithoutChild`, so it renders its
     own trigger button around `children` (no asChild/child snippet). -->
<Story name="Default">
	<Dialog.Root>
		<Dialog.Trigger
			class="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center rounded-md px-4 text-sm font-medium"
		>
			Open dialog
		</Dialog.Trigger>
		<Dialog.Content>
			<Dialog.Title>Confirm action</Dialog.Title>
			<Dialog.Description>Are you sure you want to do this? It cannot be undone.</Dialog.Description
			>
		</Dialog.Content>
	</Dialog.Root>
</Story>

<!-- What it holds is laid out within its width: a name too long for it is cut in its field. -->
<Story name="A long name, open" tags={['!autodocs']}>
	<Dialog.Root open>
		<Dialog.Content class="sm:max-w-md">
			<Dialog.Title>Send 2 items to a project</Dialog.Title>
			<Dialog.Description>Each becomes an item of the project.</Dialog.Description>
			<form class="flex flex-col gap-3 text-sm">
				<Select
					ariaLabel="Project"
					value="long"
					options={[
						{
							value: 'long',
							label: 'Letters from the harbour office to the county governor, 1840 to 1861',
						},
						{ value: 'short', label: 'Maps' },
					]}
				/>
			</form>
		</Dialog.Content>
	</Dialog.Root>
</Story>
