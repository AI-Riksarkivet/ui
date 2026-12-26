<script lang="ts" generics="At extends Arranged">
	// `horizon-layout` over an app's panels, with the controls the library leaves to its host: close a tab, open a panel,
	// maximize and restore, pop out and back to where it stood.
	//
	// The whole arrangement is the one bound value, `arranged`; every control writes a new one, made by the pure
	// operations of `layout.ts` or by the app's own (`bring`, `close`), and the library checks it before it is drawn. What
	// the app keeps beside the layout in its `At` is carried along.
	import ExternalLink from '@lucide/svelte/icons/external-link';
	import Maximize2 from '@lucide/svelte/icons/maximize-2';
	import Minimize2 from '@lucide/svelte/icons/minimize-2';
	import Plus from '@lucide/svelte/icons/plus';
	import X from '@lucide/svelte/icons/x';
	import { HorizonLayout, type Id, type View } from 'horizon-layout';
	import { tick, untrack, type Snippet } from 'svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import { observeSize } from '../../hooks/element-size.js';
	import Button from '../button/button.svelte';
	import { GatedAction } from '../gated-action/index.js';
	import DockMenu from './dock-menu.svelte';
	import DockView from './dock-view.svelte';
	import {
		bring as bringInFront,
		closePanels,
		dockBack,
		keepPanels,
		maximizePanel,
		openPanels,
		popOut,
		shownPanels,
		unmaximized,
		type Arranged,
	} from './layout.js';
	import { PanelPlaces } from './panel-place.js';
	import type { DockPanel } from './types.js';

	let {
		arranged = $bindable(),
		panels,
		bring: bringPanel = bringInFront,
		close = closePanels,
		main,
		groupControls,
		onfollow,
	}: {
		/** The arrangement. Bind it; what of it to store is `homeOf`'s to say. */
		arranged: At;
		/** Every panel, in the order the menu lists them, each id once. */
		panels: readonly DockPanel[];
		/** How a panel is brought in front, asked for from the group holding `beside`; else as a tab of that group. */
		bring?: (at: At, id: string, beside?: string) => At;
		/** How panels are closed. */
		close?: (at: At, ids: readonly string[]) => At;
		/** The panel that takes the focus when the one that held it is closed; else the first drawn. */
		main?: string;
		/** Controls of the app's own at the end of each group's, given its panel in front. */
		groupControls?: Snippet<[string]>;
		/** Follows a link of the app's own clicked in a popped-out panel; without it, that window follows it itself. */
		onfollow?: (href: string) => void;
	} = $props();

	const titleOf = (id: Id): string => panels.find((panel) => panel.id === id)?.title ?? id;

	const layout = $derived(arranged.layout);
	const maximized = $derived(layout.maximizedView);
	const opened = $derived(openPanels(layout));
	const shown = $derived(new Set(shownPanels(layout)));
	const closed = $derived(panels.filter((panel) => !opened.has(panel.id)));

	// One map for the dock's life, each panel's view put in it by its `DockView`.
	const views = new SvelteMap<Id, View>();

	/** Where the panels shown in this window are. */
	let frame = $state<HTMLElement | undefined>();

	const places = new PanelPlaces();

	const panelIn = (id: Id): HTMLElement | null =>
		frame?.querySelector<HTMLElement>(`[data-dock-panel="${id}"]`) ?? null;

	/** Where what held the focus is gone, or under a maximized panel, give it to `id`'s panel, else to the first drawn. */
	function giveFocus(id: Id | undefined): void {
		if (document.activeElement !== document.body) return;
		const to =
			(id === undefined ? null : panelIn(id)) ??
			frame?.querySelector<HTMLElement>('[data-dock-panel]');
		to?.focus({ preventScroll: true });
	}

	async function change(next: At): Promise<boolean> {
		if (next.layout === layout) return false;
		if (frame) places.note(frame);
		arranged = next;
		await tick();
		if (frame)
			places.giveBack(
				frame,
				closed.map((panel) => panel.id),
			);
		return true;
	}

	/** Show another arrangement, the reader left where they are in every panel it keeps (`DockHandle`). */
	export async function arrange(next: At, land?: string): Promise<void> {
		if ((await change(next)) && land !== undefined) giveFocus(land);
	}

	/** Bring `id` in front, open or closed. */
	export function bring(id: string, beside?: string): void {
		arranged = bringPanel(arranged, id, beside);
	}

	/** Bring `id` in front and give it the focus, once it is drawn. */
	export async function focus(id: string): Promise<void> {
		bring(id);
		await tick();
		panelIn(id)?.focus();
	}

	/** Give `id` the whole dock, or put the arrangement back (null). */
	export async function maximize(id: string | null): Promise<void> {
		const panel = id ?? maximized;
		if (panel === undefined) return;
		const next = id === null ? unmaximized(layout) : maximizePanel(layout, id);
		await arrange({ ...arranged, layout: next }, panel);
	}

	async function closeTabs(ids: readonly Id[]): Promise<void> {
		if (await change(close(arranged, ids))) giveFocus(main);
	}

	// A panel the app no longer gives leaves the arrangement before its view goes (`DockView`, drawn after this runs): the
	// library draws nothing of a layout that names a view it has not.
	$effect.pre(() => {
		const kept = keepPanels(
			arranged,
			panels.map((panel) => panel.id),
		);
		if (kept === arranged) return;
		untrack(() => {
			const held = document.activeElement !== document.body;
			void change(kept).then(() => {
				if (held) giveFocus(main);
			});
		});
	});

	/** A closed popout window, or one the browser kept blocking, returns its panel to where it stands in the dock's home
	 *  and gives it the focus: the control that popped it out, or the window that held it, has it no more. */
	function returnFromPopout(id: Id): void {
		arranged = dockBack(arranged, id);
		void focus(id);
	}

	/** Scroll each group's strip, where it has more tabs than room, to the one in front. */
	function showFrontTabs(): void {
		const tabs = frame?.querySelectorAll<HTMLElement>('.horizon-layout-tabgroup__tab--active');
		for (const tab of tabs ?? []) {
			const strip = tab.parentElement;
			if (strip === null) continue;
			const [at, room] = [tab.getBoundingClientRect(), strip.getBoundingClientRect()];
			if (at.left < room.left) strip.scrollLeft -= room.left - at.left;
			else if (at.right > room.right) strip.scrollLeft += at.right - room.right;
		}
	}
	// The library does so only when the strip itself takes the focus, so a panel asked for from elsewhere would open under a
	// hidden tab. It draws a changed layout in an effect of its own, after this one: hence the tick. A dock made narrower
	// hides the tab as well (the frame's size).
	$effect(() => {
		void shown;
		void tick().then(showFrontTabs);
	});
</script>

{#snippet closeTab(id: Id)}
	<Button
		variant="ghost"
		size="icon-xs"
		data-slot="dock-tab-close"
		class="size-4 rounded-xs"
		aria-label="Close {titleOf(id)}"
		title="Close {titleOf(id)}"
		onclick={(event) => {
			event.stopPropagation();
			void closeTabs([id]);
		}}
	>
		<X />
	</Button>
{/snippet}

{#snippet controls(active: Id)}
	<div class="flex items-center gap-0.5" data-slot="dock-group-controls">
		<DockMenu {panels} open={opened} {shown} onchoose={(id) => bring(id, active)} />
		<Button
			variant="ghost"
			size="icon-xs"
			aria-label="Maximize {titleOf(active)}"
			title="Maximize {titleOf(active)}"
			onclick={() => maximize(active)}
		>
			<Maximize2 />
		</Button>
		<Button
			variant="ghost"
			size="icon-xs"
			aria-label="Pop out {titleOf(active)}"
			title="Pop out {titleOf(active)} into its own window"
			onclick={() => (arranged = popOut(arranged, active))}
		>
			<ExternalLink />
		</Button>
		{@render groupControls?.(active)}
	</div>
{/snippet}

{#each panels as panel (panel.id)}
	<DockView {panel} {views} {closeTab} {onfollow} />
{/each}

{#if maximized}
	<div
		class="bg-background flex items-center justify-between gap-2 px-2 pt-1"
		data-slot="dock-maximized-bar"
	>
		<span class="text-sm font-medium">{titleOf(maximized)}</span>
		<Button variant="ghost" size="xs" onclick={() => maximize(null)}>
			<Minimize2 /> Restore
		</Button>
	</div>
{/if}

<div
	class="relative flex min-h-0 min-w-0 flex-[1_1_0]"
	data-slot="dock"
	bind:this={frame}
	{@attach observeSize(showFrontTabs)}
>
	<!-- Mounted whenever the dock is: the library owns the popout windows and closes every one of them when it unmounts, so
	     an empty dock with panels in their own windows must keep it. -->
	<HorizonLayout
		bind:config={() => layout, (next) => (arranged = { ...arranged, layout: next })}
		{views}
		tabgroupControls={[controls]}
		onPopoutClose={returnFromPopout}
		onPopoutBlocked={returnFromPopout}
	/>
	{#if !layout.root && !maximized}
		<!-- Over the empty layout, which stays mounted for its popout windows. -->
		<div
			class="absolute inset-0 flex flex-col items-center justify-center gap-3"
			data-slot="dock-empty"
		>
			<p class="text-muted-foreground text-sm">
				{layout.popouts?.length ? 'Every open panel is in its own window.' : 'No panel is open.'}
			</p>
			<div class="flex flex-wrap justify-center gap-2">
				{#each closed as panel (panel.id)}
					<GatedAction
						allowed={!panel.unavailable}
						action="Open {panel.title}"
						reason={panel.unavailable ?? ''}
					>
						<Button variant="secondary" size="sm" onclick={() => bring(panel.id)}>
							<Plus />
							{panel.title}
						</Button>
					</GatedAction>
				{/each}
			</div>
		</div>
	{/if}
</div>
