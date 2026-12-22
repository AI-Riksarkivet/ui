<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { buttonVariants } from '../button/index.js';
	import * as Tooltip from './index.js';

	const { Story } = defineMeta({ title: 'Components/Tooltip', tags: ['autodocs'] });
</script>

<script lang="ts">
	let page = $state(1);

	/** A soft navigation as an app runs one: the page swaps inside a view transition. */
	function go(): void {
		const swap = () => (page = page === 1 ? 2 : 1);
		if (document.startViewTransition) document.startViewTransition(swap);
		else swap();
	}
</script>

<Story name="Default">
	<div class="p-12">
		<Tooltip.Provider>
			<Tooltip.Root>
				<Tooltip.Trigger class={buttonVariants({ variant: 'secondary' })}
					>Hover or focus me</Tooltip.Trigger
				>
				<Tooltip.Content>The full value, as a tooltip</Tooltip.Content>
			</Tooltip.Root>
		</Tooltip.Provider>
	</div>
</Story>

<!-- The trigger stays on screen across the swap its press causes, as a navigation rail's row does; its tooltip closes
     on the press and is gone, not left over the new page. -->
<Story name="Closes when its press navigates">
	<div class="flex gap-6 p-12">
		<Tooltip.Provider delayDuration={300}>
			<Tooltip.Root>
				<Tooltip.Trigger class={buttonVariants({ variant: 'secondary' })} onclick={go}
					>Go to the other page</Tooltip.Trigger
				>
				<Tooltip.Content>Opens page {page === 1 ? 2 : 1}</Tooltip.Content>
			</Tooltip.Root>
		</Tooltip.Provider>
		<section aria-label="Page" class="bg-card w-96 p-6 text-sm" data-testid="page">
			Page {page}
		</section>
	</div>
</Story>
