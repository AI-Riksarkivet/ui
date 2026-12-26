<script lang="ts">
	// Hands the library one panel as a view of its own, while this is mounted. A component to a panel, because the library
	// renders a view's snippet with no argument, so each needs one that knows its panel.
	import type { Id, View } from 'horizon-layout';
	import { onDestroy, untrack, type Snippet } from 'svelte';
	import type { SvelteMap } from 'svelte/reactivity';
	import { followedByPage } from './follow-links.js';
	import { hiddenUntilStyled } from './popout-styles.js';
	import type { DockPanel } from './types.js';

	let {
		panel,
		views,
		closeTab,
		onfollow,
	}: {
		panel: DockPanel;
		views: SvelteMap<Id, View>;
		closeTab: Snippet<[Id]>;
		onfollow?: (href: string) => void;
	} = $props();

	const title = $derived(panel.title);

	// Set once: the library checks the whole layout again whenever the map changes.
	untrack(() =>
		views.set(panel.id, {
			get title() {
				return title;
			},
			snippet: view,
			tabControls: [closeTab],
		}),
	);
	onDestroy(() => views.delete(panel.id));
</script>

{#snippet view()}
	<!-- No stop of the Tab key: it holds the focus only between two of its own, and the tab in front says which it is. -->
	<div
		class="size-full overflow-auto outline-none"
		tabindex="-1"
		data-slot="dock-panel"
		data-dock-panel={panel.id}
		{@attach hiddenUntilStyled}
		{@attach onfollow && followedByPage(onfollow)}
	>
		{@render panel.content()}
	</div>
{/snippet}
