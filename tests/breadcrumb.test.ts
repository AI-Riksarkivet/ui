import { describe, expect, test } from 'vitest';
import { foldTrail } from '../src/lib/components/breadcrumb/fold.js';

describe('a folded trail', () => {
	const trail = ['a', 'b', 'c', 'd', 'e'];

	test('one that fits comes back whole', () => {
		expect(foldTrail(trail, 5)).toEqual({ lead: [], hidden: [], tail: trail });
	});

	test('keeps the first level and the current page, and hides the middle', () => {
		expect(foldTrail(trail, 3)).toEqual({ lead: ['a'], hidden: ['b', 'c'], tail: ['d', 'e'] });
	});

	test('never shows fewer than the first level and the current page', () => {
		expect(foldTrail(trail, 0)).toEqual({ lead: ['a'], hidden: ['b', 'c', 'd'], tail: ['e'] });
	});
});
