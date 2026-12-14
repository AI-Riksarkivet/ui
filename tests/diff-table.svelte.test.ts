// @vitest-environment happy-dom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, test, vi } from 'vitest';
import Harness from './fixtures/diff-table-harness.svelte';
import {
	diffSummary,
	isDiffRowIncluded,
	seedDiffIncluded,
	type DiffRow,
} from '../src/lib/components/diff-table/diff.js';

const ROWS: DiffRow[] = [
	{ key: 'a', label: 'caption', detail: 'string', change: 'added' },
	{ key: 'b', label: 'legacy_id', detail: 'int32', change: 'removed', included: false },
	{ key: 'c', label: 'score', before: 'float', detail: 'double', change: 'changed' },
];

let mounted: ReturnType<typeof mount> | null = null;
afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	document.body.innerHTML = '';
});

describe('a diff', () => {
	test('counts the included rows by kind', () => {
		const map = seedDiffIncluded(ROWS);
		expect(map).toEqual({ a: true, b: false, c: true });
		expect(diffSummary(ROWS, map)).toEqual({
			keys: ['a', 'c'],
			additions: 1,
			removals: 0,
			changes: 1,
			total: 2,
		});
		expect(isDiffRowIncluded(ROWS[1]!, { b: true })).toBe(true);
		expect(diffSummary(ROWS, {}).total).toBe(2);
	});

	test('a read-only table draws every row with no checkbox, a change as before and after', () => {
		mounted = mount(Harness, { target: document.body, props: { rows: ROWS } });
		flushSync();
		expect(document.querySelectorAll('[data-slot="diff-table-row"]')).toHaveLength(3);
		expect(document.querySelector('[data-slot="checkbox"]')).toBeNull();
		const changed = document.querySelector('[data-change="changed"]')!;
		expect(changed.textContent).toContain('float');
		expect(changed.textContent).toContain('double');
		// The row's header cell names it, so a screen reader reads each cell against its field.
		expect(changed.querySelector('th[scope="row"]')!.textContent).toBe('score');
	});

	test('a selectable table leaves a row out on a press and applies the rest', () => {
		const onApply = vi.fn();
		mounted = mount(Harness, {
			target: document.body,
			props: { rows: ROWS, selectable: true, onApply },
		});
		flushSync();
		(document.querySelector('[data-change="added"]') as HTMLElement).click();
		flushSync();
		expect(document.querySelector('[data-change="added"]')!.getAttribute('data-included')).toBe(
			'false',
		);
		(document.querySelector('[data-slot="diff-table-apply"]') as HTMLButtonElement).click();
		flushSync();
		expect(onApply).toHaveBeenCalledWith(['c']);
		expect(document.querySelector('[data-slot="diff-table-applied"]')!.textContent).toContain(
			'1 change applied',
		);
	});
});
