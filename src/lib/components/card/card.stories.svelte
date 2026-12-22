<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { cn } from '../../utils/cn.js';
	import Card from './card.svelte';
	import { cardVariants } from './variants.js';

	const { Story } = defineMeta({ title: 'Components/Card', component: Card, tags: ['autodocs'] });
</script>

<Story name="Default">
	<Card class="max-w-sm p-4">
		<p class="text-base font-medium">Letters 1843</p>
		<p class="text-muted-foreground text-sm">Four tables, 12,408 rows</p>
	</Card>
</Story>

<!-- An element of the caller's own that is a card: here a link, the second one the open one of the two. -->
<Story name="A link, and the one chosen">
	<div class="grid max-w-2xl grid-cols-2 gap-4">
		{#each ['Letters 1843', 'Maps of the parish'] as title, i (title)}
			<a
				href="#card"
				aria-current={i === 1 ? 'true' : undefined}
				class={cn(cardVariants({ interactive: true, selected: i === 1 }), 'block')}
			>
				<span class="bg-muted block h-24"></span>
				<span class="block p-4 text-base font-medium">{title}</span>
			</a>
		{/each}
	</div>
</Story>

<!-- A list whose rows run from edge to edge: the card cuts them to its corners. -->
<Story name="A list">
	<ul class={cn(cardVariants(), 'max-w-md divide-y overflow-hidden')}>
		{#each ['Letter to the county governor', 'Map of the parish', 'Estate inventory'] as row (row)}
			<li class="px-3 py-2 text-sm">{row}</li>
		{/each}
	</ul>
</Story>
