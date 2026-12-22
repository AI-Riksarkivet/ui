<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { Button } from '../button/index.js';
	import { Toaster, toast } from './index.js';

	const { Story } = defineMeta({ title: 'Components/Toast', tags: ['autodocs'] });
</script>

<Story name="Every type">
	<div class="flex flex-wrap gap-2">
		<Button size="sm" variant="secondary" onclick={() => toast('A plain message')}>Plain</Button>
		<Button
			size="sm"
			variant="secondary"
			onclick={() => toast.success('Saved', { description: 'The change is in version 8.' })}
			>Success</Button
		>
		<Button size="sm" variant="secondary" onclick={() => toast.error('The save was refused')}
			>Error</Button
		>
		<Button size="sm" variant="secondary" onclick={() => toast.warning('The table is protected')}
			>Warning</Button
		>
		<Button size="sm" variant="secondary" onclick={() => toast.info('A new version is out')}
			>Info</Button
		>
		<Button
			size="sm"
			variant="secondary"
			onclick={() => toast('Moved to the trash', { action: { label: 'Undo', onClick: () => {} } })}
			>With an action</Button
		>
	</div>
	<Toaster />
</Story>

<!-- A toast with an action and a cancel, shown as the story opens: the action a solid fill, the cancel a ghost (muted
     text, the foreground and a tint on hover and focus). -->
<Story
	name="An action and a cancel"
	play={() => {
		toast('Moved to the trash', {
			description: 'Three items.',
			duration: Number.POSITIVE_INFINITY,
			action: { label: 'Undo', onClick: () => {} },
			cancel: { label: 'Dismiss', onClick: () => {} },
		});
	}}
>
	<Toaster />
</Story>
