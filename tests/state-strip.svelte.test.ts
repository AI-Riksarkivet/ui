// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import StateStrip from '../src/lib/components/state-strip/state-strip.svelte';
import { rampStep, shares, toggle } from '../src/lib/components/state-strip/strip.js';

const ITEMS = [
	{ value: 'new', label: 'New', count: 3 },
	{ value: 'review', label: 'In review', count: 7 },
	{ value: 'done', label: 'Done', count: 10 },
];

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render(props: Partial<{ multiple: boolean; pressed: string[] }> = {}) {
	const onPressedChange = vi.fn();
	const state = $state({ items: ITEMS.map((i) => ({ ...i })) });
	mounted = mount(StateStrip, {
		target: document.body,
		props: {
			label: 'Filter by state',
			get items() {
				return state.items;
			},
			onPressedChange,
			...props,
		},
	});
	flushSync();
	const button = (value: string) =>
		document.querySelector<HTMLButtonElement>(
			`[data-slot="state-strip-item"][data-value="${value}"]`,
		)!;
	return { state, button, onPressedChange };
}

describe('a state strip', () => {
	test('a press turns a filter on and says so, and a second press turns it off', () => {
		const { button, onPressedChange } = render();
		expect(button('review').getAttribute('aria-pressed')).toBe('false');
		button('review').click();
		flushSync();
		expect(onPressedChange).toHaveBeenLastCalledWith(['review']);
		expect(button('review').getAttribute('aria-pressed')).toBe('true');
		button('new').click();
		flushSync();
		// The pressed values follow the strip's order, not the order of the presses.
		expect(onPressedChange).toHaveBeenLastCalledWith(['new', 'review']);
		button('review').click();
		flushSync();
		expect(onPressedChange).toHaveBeenLastCalledWith(['new']);
		expect(button('review').getAttribute('aria-pressed')).toBe('false');
	});

	test('compact, an item is its mark in the tone it was given, its name and its count', () => {
		mounted = mount(StateStrip, {
			target: document.body,
			props: {
				label: 'Filter by state',
				size: 'sm',
				items: [{ value: 'done', label: 'Done', count: 10, tone: 'success' }],
			},
		});
		flushSync();
		const button = document.querySelector<HTMLElement>('[data-slot="state-strip-item"]')!;
		expect(button.querySelector('[data-slot="status-mark"]')?.getAttribute('data-tone')).toBe(
			'success',
		);
		// The rolling digits' own strips are decoration, hidden from assistive technology.
		for (const hidden of button.querySelectorAll('[aria-hidden="true"]')) hidden.remove();
		expect(button.textContent?.replace(/\s+/g, ' ').trim()).toBe('Done 10');
	});

	test('one at a time, a press replaces the filter that was on', () => {
		const { button, onPressedChange } = render({ multiple: false, pressed: ['new'] });
		button('done').click();
		flushSync();
		expect(onPressedChange).toHaveBeenLastCalledWith(['done']);
		expect(button('new').getAttribute('aria-pressed')).toBe('false');
		expect(button('done').getAttribute('aria-pressed')).toBe('true');
	});

	test('a count that changes is the new number in the filter’s name and its digits', async () => {
		const { state, button } = render();
		// The digits turn to the value from the first frame after mounting.
		await new Promise((done) => requestAnimationFrame(done));
		expect(button('done').textContent?.replace(/\s+/g, ' ')).toContain('Done 10');
		state.items[2]!.count = 12;
		flushSync();
		const name = button('done').querySelector('.sr-only')?.textContent;
		expect(name).toBe('12');
		// Each digit's strip turns to its row: "1" then "2".
		const rows = [
			...button('done').querySelectorAll<HTMLElement>('[aria-hidden="true"] [style]'),
		].map((el) => el.style.getPropertyValue('--rd-index'));
		expect(rows.filter(Boolean).slice(-2)).toEqual(['1', '2']);
	});
});

describe('the strip’s arithmetic', () => {
	test('the ramp spreads from the lightest step to the darkest, and a lone state is the accent', () => {
		expect([0, 1, 2, 3, 4].map((i) => rampStep(i, 5))).toEqual([1, 2, 3, 4, 5]);
		expect([0, 1].map((i) => rampStep(i, 2))).toEqual([1, 5]);
		expect([0, 1, 2].map((i) => rampStep(i, 3))).toEqual([1, 3, 5]);
		expect(rampStep(0, 1)).toBe(4);
	});

	test('toggle adds in the strip’s order and takes out what was on', () => {
		const order = ['a', 'b', 'c'];
		expect(toggle(['c'], 'a', order, true)).toEqual(['a', 'c']);
		expect(toggle(['a', 'c'], 'a', order, true)).toEqual(['c']);
		expect(toggle(['a'], 'b', order, false)).toEqual(['b']);
		expect(toggle(['b'], 'b', order, false)).toEqual([]);
	});

	test('shares are each count’s part of the whole, and nothing when nothing is counted', () => {
		expect(shares(ITEMS)).toEqual([0.15, 0.35, 0.5]);
		expect(shares([{ value: 'a', label: 'A', count: 0 }])).toEqual([0]);
		expect(
			shares([
				{ value: 'a', label: 'A', count: -2 },
				{ value: 'b', label: 'B', count: 2 },
			]),
		).toEqual([0, 1]);
	});
});
