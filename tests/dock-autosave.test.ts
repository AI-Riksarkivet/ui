import type { LayoutConfig, SplitConfig } from 'horizon-layout';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { LayoutAutosave, type LayoutStore } from '../src/lib/components/dock/autosave.js';
import { readStoredLayout } from '../src/lib/components/dock/layout.js';

const LAYOUT: LayoutConfig = {
	root: {
		direction: 'horizontal',
		views: [
			{ tabs: ['list'], activeTabIndex: 0 },
			{ tabs: ['map'], activeTabIndex: 0 },
		],
		splitPoints: [0.5],
	},
};
const ALONE: LayoutConfig = { root: { tabs: ['map'], activeTabIndex: 0 } };
const split = (at: number): LayoutConfig => ({
	root: { ...(LAYOUT.root as SplitConfig), splitPoints: [at] },
});

/** An app's store: one layout as text, over which, broken, only a reset writes. */
class Kept implements LayoutStore {
	text: string | null;
	writes = 0;
	constructor(text: string | null = null) {
		this.text = text;
	}
	loadLayout() {
		if (this.text === null) return { status: 'absent' } as const;
		try {
			return readStoredLayout(JSON.parse(this.text), ['list', 'map']);
		} catch {
			return { status: 'unreadable', detail: 'it is not JSON' } as const;
		}
	}
	saveLayout(layout: LayoutConfig) {
		if (this.text === '{not json') return false;
		return this.reset(layout);
	}
	reset(layout: LayoutConfig) {
		this.text = JSON.stringify(layout);
		this.writes += 1;
		return true;
	}
}

beforeEach(() => {
	vi.useFakeTimers();
});
afterEach(() => {
	vi.useRealTimers();
});

test('a stored layout that cannot be read is written over by nothing but a reset, after which changes are saved', async () => {
	const stored = JSON.stringify({ root: { tabs: ['gone'], activeTabIndex: 0 } });
	const store = new Kept(stored);
	const autosave = new LayoutAutosave(store);
	expect(autosave.read()).toMatchObject({
		status: 'unreadable',
		detail: expect.stringContaining('gone'),
	});
	autosave.schedule(LAYOUT);
	await vi.runAllTimersAsync();
	autosave.dispose();
	expect(store.text).toBe(stored);

	autosave.reset(LAYOUT);
	autosave.schedule(ALONE);
	await vi.runAllTimersAsync();
	expect(store.loadLayout()).toEqual({ status: 'ok', layout: ALONE });
});

test('a layout found unreadable at a save stops saving, and says why once', async () => {
	const store = new Kept(JSON.stringify(LAYOUT));
	const refused: string[] = [];
	const autosave = new LayoutAutosave(store, { onRefused: (detail) => refused.push(detail) });
	expect(autosave.read().status).toBe('ok');

	store.text = '{not json';
	autosave.schedule(ALONE);
	await vi.runAllTimersAsync();
	autosave.schedule(LAYOUT);
	await vi.runAllTimersAsync();
	expect(autosave.saving).toBe(false);
	expect(refused).toEqual(['it is not JSON']);
	expect(store.text).toBe('{not json');
});

test('a layout the dock could not draw is not stored, and the next it can is', async () => {
	const store = new Kept();
	const autosave = new LayoutAutosave(store);
	expect(autosave.read().status).toBe('absent');
	// A pane under the library's least share of the width.
	autosave.schedule(split(0.07));
	await vi.runAllTimersAsync();
	expect(store.text).toBeNull();
	autosave.schedule(LAYOUT);
	await vi.runAllTimersAsync();
	expect(store.loadLayout()).toEqual({ status: 'ok', layout: LAYOUT });
});

test('a drag is one write, of where it ended, and one still waiting as the page leaves is written then', async () => {
	const store = new Kept();
	const autosave = new LayoutAutosave(store, { debounceMs: 400 });
	autosave.read();
	for (const at of [0.4, 0.45, 0.55]) {
		autosave.schedule(split(at));
		await vi.advanceTimersByTimeAsync(300);
	}
	expect(store.writes).toBe(0);
	await vi.advanceTimersByTimeAsync(100);
	expect(store.writes).toBe(1);
	expect(store.loadLayout()).toEqual({ status: 'ok', layout: split(0.55) });

	autosave.schedule(ALONE);
	autosave.dispose();
	expect(store.loadLayout()).toEqual({ status: 'ok', layout: ALONE });
});
