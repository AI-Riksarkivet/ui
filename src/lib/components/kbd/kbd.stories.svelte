<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { buttonVariants } from '../button/index.js';
	import * as Tooltip from '../tooltip/index.js';
	import { Kbd } from './index.js';

	const { Story } = defineMeta({ title: 'Components/Kbd', tags: ['autodocs'] });
</script>

<Story name="Beside what they do">
	<dl class="grid w-96 grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-2 text-sm">
		<dt><Kbd>?</Kbd></dt>
		<dd>This list</dd>
		<dt class="flex gap-1"><Kbd>Ctrl+Shift+Z</Kbd><Kbd>Ctrl+Y</Kbd></dt>
		<dd>Redo</dd>
	</dl>
</Story>

<Story name="In a tooltip">
	<div class="p-12">
		<Tooltip.Provider>
			<Tooltip.Root open>
				<Tooltip.Trigger class={buttonVariants({ variant: 'secondary' })}>Save</Tooltip.Trigger>
				<Tooltip.Content>Save <Kbd>Ctrl+S</Kbd></Tooltip.Content>
			</Tooltip.Root>
		</Tooltip.Provider>
	</div>
</Story>
