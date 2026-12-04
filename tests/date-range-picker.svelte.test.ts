// @vitest-environment happy-dom
import { parseDate } from '@internationalized/date';
import { flushSync, mount, tick, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import DateRangePicker from '../src/lib/components/date-range-picker/date-range-picker.svelte';
import { parseIsoDate, toIsoDate } from '../src/lib/components/date-range-picker/range.js';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

const settle = async () => {
	flushSync();
	await tick();
	await new Promise((done) => setTimeout(done, 20));
	flushSync();
};

/** Mounts the picker with its range held by the test as an app holds it, so the test can write either end. */
function render(props: { start?: string | null; end?: string | null } = {}) {
	const onValueChange = vi.fn();
	const range = $state({ start: props.start ?? null, end: props.end ?? null });
	mounted = mount(DateRangePicker, {
		target: document.body,
		props: {
			label: 'Created',
			locale: 'en-GB',
			onValueChange,
			get start() {
				return range.start;
			},
			set start(value) {
				range.start = value;
			},
			get end() {
				return range.end;
			},
			set end(value) {
				range.end = value;
			},
		},
	});
	flushSync();
	const segments = (type: 'start' | 'end') =>
		[
			...document.querySelectorAll<HTMLElement>(
				`[data-slot="date-range-picker-${type}"] [data-segment]`,
			),
		].filter((s) => s.dataset['segment'] !== 'literal');
	/** What an end's segments show, e.g. `20/11/2026`, `Empty/Empty/Empty`. */
	const shown = (type: 'start' | 'end') =>
		segments(type)
			.map((s) => s.getAttribute('aria-valuetext'))
			.join('/');
	return { onValueChange, segments, shown, range };
}

const press = (el: Element, key: string) => {
	el.dispatchEvent(
		new KeyboardEvent('keydown', { key, code: key, bubbles: true, cancelable: true }),
	);
	flushSync();
};

describe('a date-range picker', () => {
	test('typed digits fill an end, and one end alone is a range', async () => {
		const { onValueChange, segments } = render();
		const [day, month, year] = segments('start');
		day!.focus();
		for (const key of ['0', '2']) press(day!, key);
		// A filled segment hands the keyboard to the next.
		expect(document.activeElement).toBe(month);
		for (const key of ['1', '1']) press(month!, key);
		for (const key of ['2', '0', '2', '6']) press(year!, key);
		await settle();
		expect(onValueChange).toHaveBeenLastCalledWith({ start: '2026-11-02', end: null });
	});

	test('the arrows step a segment and move between segments', async () => {
		const { onValueChange, segments } = render({ start: '2026-11-02', end: '2026-11-20' });
		const [day, month] = segments('end');
		day!.focus();
		press(day!, 'ArrowUp');
		await settle();
		expect(onValueChange).toHaveBeenLastCalledWith({ start: '2026-11-02', end: '2026-11-21' });
		press(day!, 'ArrowRight');
		expect(document.activeElement).toBe(month);
		press(month!, 'ArrowDown');
		await settle();
		expect(onValueChange).toHaveBeenLastCalledWith({ start: '2026-11-02', end: '2026-10-21' });
	});

	test('the calendar opens from its button, moves by day with the arrows and picks the other end with Enter', async () => {
		const { onValueChange } = render({ start: '2026-11-02' });
		document.querySelector<HTMLElement>('[data-slot="date-range-picker-trigger"]')!.click();
		await settle();
		const focused = () => (document.activeElement as HTMLElement | null)?.dataset['value'];
		// The keyboard lands on the day already picked.
		expect(focused()).toBe('2026-11-02');
		press(document.activeElement!, 'ArrowRight');
		expect(focused()).toBe('2026-11-03');
		press(document.activeElement!, 'ArrowDown');
		expect(focused()).toBe('2026-11-10');
		press(document.activeElement!, 'Enter');
		await settle();
		expect(onValueChange).toHaveBeenLastCalledWith({ start: '2026-11-02', end: '2026-11-10' });
	});

	test('an app’s write to either end shows, one end alone included', async () => {
		const { shown, range } = render();
		range.end = '2026-11-20';
		await settle();
		expect(shown('start')).toBe('Empty/Empty/Empty');
		expect(shown('end')).toBe('20/11/2026');

		range.start = '2026-11-02';
		await settle();
		expect(shown('start')).toBe('2/11/2026');

		range.start = null;
		await settle();
		expect(shown('start')).toBe('Empty/Empty/Empty');
		expect(shown('end')).toBe('20/11/2026');

		range.end = '2026-11-25';
		await settle();
		expect(shown('end')).toBe('25/11/2026');
	});

	test('the clear button empties both ends and the field', async () => {
		const { onValueChange, segments } = render({ start: '2026-11-02', end: '2026-11-20' });
		const clear = document.querySelector<HTMLElement>('[data-slot="date-range-picker-clear"]')!;
		clear.focus();
		clear.click();
		await settle();
		expect(onValueChange).toHaveBeenLastCalledWith({ start: null, end: null });
		for (const s of [...segments('start'), ...segments('end')])
			expect(s.getAttribute('aria-valuetext')).toBe('Empty');
		// Nothing to clear, so no button for it, and the keyboard is on the first segment rather than the page.
		expect(document.querySelector('[data-slot="date-range-picker-clear"]')).toBeNull();
		expect(document.activeElement).toBe(segments('start')[0]);
	});
});

describe('the picker’s ISO edge', () => {
	test('a well-formed calendar date is read, anything else is none', () => {
		expect(parseIsoDate('2026-12-04')?.toString()).toBe('2026-12-04');
		expect(parseIsoDate('2026-02-30')).toBeUndefined();
		expect(parseIsoDate('2026-1-4')).toBeUndefined();
		expect(parseIsoDate('yesterday')).toBeUndefined();
		expect(parseIsoDate(null)).toBeUndefined();
		expect(toIsoDate(parseDate('2026-01-09'))).toBe('2026-01-09');
		expect(toIsoDate(undefined)).toBeNull();
	});
});
