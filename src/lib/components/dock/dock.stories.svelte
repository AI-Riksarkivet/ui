<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Clock from '@lucide/svelte/icons/clock';
	import FileText from '@lucide/svelte/icons/file-text';
	import Image from '@lucide/svelte/icons/image';
	import List from '@lucide/svelte/icons/list';
	import MapIcon from '@lucide/svelte/icons/map';
	import {
		Dock,
		maximizePanel,
		type Arranged,
		type DockPanel,
		type LayoutConfig,
	} from './index.js';

	const { Story } = defineMeta({ title: 'Components/Dock', tags: ['autodocs'] });

	const LAYOUT: LayoutConfig = {
		root: {
			direction: 'horizontal',
			views: [
				{ tabs: ['list'], activeTabIndex: 0 },
				{
					direction: 'vertical',
					views: [
						{ tabs: ['picture', 'text'], activeTabIndex: 0 },
						{ tabs: ['history'], activeTabIndex: 0 },
					],
					splitPoints: [0.6],
				},
			],
			splitPoints: [0.4],
		},
	};
	const docked = (layout: LayoutConfig): Arranged => ({ layout, home: null });
	const LETTERS = ['A letter from the harbour', 'The harvest of 1868', 'Soundings along the coast'];
</script>

<script lang="ts">
	let arranged = $state.raw(docked(LAYOUT));
	let maximized = $state.raw(docked(maximizePanel(LAYOUT, 'picture')));
	let empty = $state.raw(docked({}));

	const panels: DockPanel[] = [
		{
			id: 'list',
			title: 'Letters',
			icon: List,
			group: 'All letters',
			about: 'Every letter, newest first',
			content: list,
		},
		{
			id: 'map',
			title: 'Map',
			icon: MapIcon,
			group: 'All letters',
			about: 'Where they were sent from',
			unavailable: 'no letter names a place',
			content: text,
		},
		{
			id: 'picture',
			title: 'Picture',
			icon: Image,
			group: 'Selected letter',
			about: 'The page as it was photographed',
			content: picture,
		},
		{
			id: 'text',
			title: 'Text',
			icon: FileText,
			group: 'Selected letter',
			about: 'What it says, line by line',
			content: text,
		},
		{
			id: 'history',
			title: 'History',
			icon: Clock,
			group: 'Selected letter',
			about: 'Who changed it, and when',
			content: history,
		},
	];
</script>

{#snippet list()}
	<ul class="text-sm">
		{#each LETTERS as letter (letter)}<li class="px-3 py-2">{letter}</li>{/each}
	</ul>
{/snippet}
{#snippet picture()}
	<div class="p-3"><div class="bg-muted h-40 w-28 rounded-lg"></div></div>
{/snippet}
{#snippet text()}
	<p class="p-3 text-sm">The ships came into the harbour at dawn.</p>
{/snippet}
{#snippet history()}
	<p class="text-muted-foreground p-3 text-sm">Read by Greta on 4 November.</p>
{/snippet}

{#snippet framed(name: string)}
	<div class="flex h-[32rem] w-[60rem] flex-col" data-story={name}>
		{#if name === 'maximized'}
			<Dock bind:arranged={maximized} {panels} main="list" />
		{:else if name === 'empty'}
			<Dock bind:arranged={empty} {panels} main="list" />
		{:else}
			<Dock bind:arranged {panels} main="list" />
		{/if}
	</div>
{/snippet}

<!-- A tab is dragged to another group or to a group's edge; the controls of a group come with the pointer over it. -->
<Story name="Arranged" asChild>{@render framed('arranged')}</Story>

<Story name="Maximized" asChild>{@render framed('maximized')}</Story>

<Story name="Empty" asChild>{@render framed('empty')}</Story>
