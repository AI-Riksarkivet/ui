export { default as Dock } from './dock.svelte';
export type { DockHandle, DockPanel } from './types.js';
export { LayoutAutosave, type LayoutStore } from './autosave.js';
export {
	docked,
	homeOf,
	readStoredLayout,
	type Arranged,
	type LayoutConfig,
	type LayoutRead,
} from './layout.js';
