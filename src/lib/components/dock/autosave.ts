/**
 * A dock's arrangement, restored once and saved after every change, wherever the app keeps it (`LayoutStore`).
 *
 * Two rules carry this file, and both are about not destroying what a person arranged:
 *
 * 1. An unreadable layout is never overwritten. When the stored layout exists and cannot be read
 *    (`unreadable`), saving is off: the app shows a default and says so, and no change is stored, until the
 *    person asks for a reset.
 * 2. A drag is one write. A resize changes the layout on every pointer move, so saves are debounced
 *    to the trailing edge, and a save still pending when the page goes is written then (`flush`).
 */
import type { LayoutConfig } from 'horizon-layout';
import { showable, type LayoutRead } from './layout.js';

/** Where an app keeps one dock's layout. */
export interface LayoutStore {
	/** The stored layout, read with `readStoredLayout`. */
	loadLayout(): LayoutRead;
	/** Store `layout`; false when what is stored could not be read, over which nothing is written. */
	saveLayout(layout: LayoutConfig): boolean;
	/** Store `layout` over whatever is there, since the person asked for it; false when it was not stored. */
	reset(layout: LayoutConfig): boolean;
}

export class LayoutAutosave {
	readonly #store: LayoutStore;
	readonly #debounceMs: number;
	readonly #onRefused: (detail: string) => void;
	#timer: ReturnType<typeof setTimeout> | null = null;
	/** The layout the pending timer will write. */
	#pending: LayoutConfig | null = null;
	#refuseToSave = false;

	/** `onRefused` is told why when a save finds the stored layout unreadable. */
	constructor(
		store: LayoutStore,
		{
			debounceMs = 400,
			onRefused = () => {},
		}: { debounceMs?: number; onRefused?: (detail: string) => void } = {},
	) {
		this.#store = store;
		this.#debounceMs = debounceMs;
		this.#onRefused = onRefused;
	}

	/**
	 * Read the stored layout, and save or refuse by what it is: `unreadable` turns saving off. Read again whenever it may
	 * have changed since, by another tab or a reset.
	 */
	read(): LayoutRead {
		const read = this.#store.loadLayout();
		this.#refuseToSave = read.status === 'unreadable';
		return read;
	}

	/** Whether changes are being saved; false while a stored layout could not be read. */
	get saving(): boolean {
		return !this.#refuseToSave;
	}

	/**
	 * The layout changed: store it after the debounce (with every popped-out panel docked, `homeOf`: the caller's), unless
	 * saving is off or the dock could not show it. Such a layout would be read back as unreadable after a reload; it is
	 * not stored, and what was stored stays (the library refuses to draw it, and says so on the console).
	 */
	schedule(layout: LayoutConfig): void {
		if (this.#refuseToSave || !showable(layout)) return;
		if (this.#timer !== null) clearTimeout(this.#timer);
		this.#pending = layout;
		this.#timer = setTimeout(() => this.flush(), this.#debounceMs);
	}

	/** Write a pending save now: the page is leaving, or the debounce ran out. */
	flush(): void {
		if (this.#timer !== null) clearTimeout(this.#timer);
		this.#timer = null;
		const layout = this.#pending;
		this.#pending = null;
		if (layout === null || this.#refuseToSave) return;
		if (this.#store.saveLayout(layout)) return;
		// Refused: the stored document became unreadable since it was read. Saving stops, and the page
		// is told why, rather than a change silently not being kept.
		const read = this.read();
		if (read.status === 'unreadable') this.#onRefused(read.detail);
	}

	/** The person chose to replace a stored layout that could not be read: store `layout`, save again. */
	reset(layout: LayoutConfig): void {
		if (this.#store.reset(layout)) this.#refuseToSave = false;
	}

	/** The page is leaving: what is pending is written, not dropped. */
	dispose(): void {
		this.flush();
	}
}
