// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ListRow } from '../src/lib/components/list-row/index.js';
import ListRowLinesHost from './fixtures/list-row-lines-host.svelte';

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

function render(props: Record<string, unknown>) {
	if (mounted) unmount(mounted);
	mounted = mount(ListRow, {
		target: document.body,
		props: { label: 'Map of the parish', description: 'One sheet, 1790', ...props },
	});
	flushSync();
	return document.querySelector<HTMLButtonElement>('[data-slot="list-row"]')!;
}

describe('a list row', () => {
	it('is the current row of a plain list only while selected', () => {
		const row = render({ selected: true });
		expect(row.getAttribute('aria-current')).toBe('true');
		expect(row.dataset['state']).toBe('selected');
		expect(row.hasAttribute('role')).toBe(false);
		const other = render({ selected: false });
		expect(other.hasAttribute('aria-current')).toBe(false);
		expect(other.dataset['state']).toBeUndefined();
	});

	it('is a toggle when one of many may be chosen', () => {
		expect(render({ selection: 'pressed', selected: true }).getAttribute('aria-pressed')).toBe(
			'true',
		);
		expect(render({ selection: 'pressed', selected: false }).getAttribute('aria-pressed')).toBe(
			'false',
		);
	});

	it('is an option of the caller’s listbox, selected or not', () => {
		const row = render({ selection: 'option', selected: true });
		expect(row.getAttribute('role')).toBe('option');
		expect(row.getAttribute('aria-selected')).toBe('true');
		expect(render({ selection: 'option', selected: false }).getAttribute('aria-selected')).toBe(
			'false',
		);
	});

	it('refuses a selection it does not know', () => {
		expect(() => render({ selection: 'checked' })).toThrow(TypeError);
	});

	it('hands its click to the caller, modifier keys and all', () => {
		const onclick = vi.fn();
		const row = render({ onclick });
		row.dispatchEvent(new MouseEvent('click', { bubbles: true, shiftKey: true }));
		expect(onclick).toHaveBeenCalledOnce();
		expect(onclick.mock.calls[0]![0].shiftKey).toBe(true);
	});

	it('names itself by its label and its secondary text', () => {
		const row = render({});
		expect(row.querySelector('[data-slot="list-row-label"]')?.textContent).toBe(
			'Map of the parish',
		);
		expect(row.querySelector('[data-slot="list-row-description"]')?.textContent).toBe(
			'One sheet, 1790',
		);
	});

	it('takes several secondary lines as a snippet, each keeping its own attributes', () => {
		mounted = mount(ListRowLinesHost, {
			target: document.body,
			props: {
				lines: [
					{ key: 'time', text: '0:01.0–0:02.5' },
					{ key: 'made', text: 'model 1 · 0.91' },
				],
			},
		});
		flushSync();
		const lines = document.querySelector('[data-slot="list-row-description"]')!;
		expect([...lines.children].map((line) => line.getAttribute('data-line'))).toEqual([
			'time',
			'made',
		]);
		expect(lines.querySelector('[data-line="made"]')?.textContent).toBe('model 1 · 0.91');
	});

	it('draws no secondary text for an empty one', () => {
		expect(render({ description: '' }).querySelector('[data-slot="list-row-description"]')).toBe(
			null,
		);
	});

	it('marks a label that stands in for a missing name, and only then', () => {
		const label = (row: HTMLElement) => row.querySelector('[data-slot="list-row-label"]')!;
		const unnamed = label(render({ label: 'No class yet', unnamed: true }));
		expect(unnamed.hasAttribute('data-unnamed')).toBe(true);
		expect(unnamed.textContent).toBe('No class yet');
		expect(label(render({})).hasAttribute('data-unnamed')).toBe(false);
	});
});
