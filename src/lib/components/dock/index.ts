export { default as Dock } from './dock.svelte';
export type { DockHandle, DockPanel } from './types.js';
export { LayoutAutosave, type LayoutStore } from './autosave.js';
export {
	bring,
	carryInto,
	closePanel,
	closePanels,
	closedPanels,
	dockBack,
	groupOf,
	groupsOf,
	homeOf,
	isSplit,
	mapGroups,
	maximizePanel,
	openPanel,
	openPanels,
	popOut,
	readStoredLayout,
	revealPanel,
	sameLayout,
	sharesOf,
	shownPanels,
	splitPoints,
	tabsOf,
	unmaximized,
	withPopouts,
	withTabsBack,
	type Arranged,
	type LayoutRead,
} from './layout.js';
export type { LayoutConfig, NodeConfig, SplitConfig, TabGroupConfig } from 'horizon-layout';
