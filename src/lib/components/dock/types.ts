import type { Component, Snippet } from 'svelte';
import type { Arranged } from './layout.js';

/** One panel an app can show in its dock. */
export interface DockPanel {
	/** Names it in a layout, so it stays what it is for as long as layouts are stored. */
	readonly id: string;
	/** Its tab, its window's title and its name in the menu. */
	readonly title: string;
	readonly icon?: Component<{ class?: string }>;
	/** The heading the menu lists it under, with the panels beside it in the list that name the same. */
	readonly group?: string;
	/** One line of what it is for. */
	readonly about?: string;
	/** Why it cannot be opened now, in place of what it is for; one that is open already keeps its place. */
	readonly unavailable?: string | null;
	/** Said beside its name in the menu in place of whether it is open, such as "Set up…". */
	readonly note?: string | null;
	/**
	 * What it draws. Its tab shown, moved, maximized or popped out, a panel is mounted anew, and in a window of its own
	 * outside the page's component tree: what has to survive that lives in a module, not in the component or a context.
	 */
	readonly content: Snippet;
}

/** What an app may ask of its mounted dock (`bind:this`). */
export interface DockHandle<At extends Arranged = Arranged> {
	/** Bring a panel in front, open or closed. */
	reveal(id: string, beside?: string): void;
	/** Bring a panel in front and give it the focus. */
	focus(id: string): Promise<void>;
	/** Give a panel the whole dock, or put the arrangement back (null). */
	maximize(id: string | null): Promise<void>;
	/**
	 * Show another arrangement with the reader left where they are, scrolled and focused, in every panel it keeps. Where
	 * nothing has the focus once it is drawn, the panel `land` takes it.
	 */
	arrange(next: At, land?: string): Promise<void>;
}
