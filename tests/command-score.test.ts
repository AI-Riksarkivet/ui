import { describe, expect, test } from 'vitest';
import { rankCommandMatch, resultsSpoken } from '../src/lib/components/command/score.js';

describe('a command row’s rank', () => {
	test('an exact match outranks a prefix, which outranks a looser match of the same score', () => {
		const exact = rankCommandMatch(0.5, 'Line chart', 'line chart');
		const prefix = rankCommandMatch(0.5, 'Line chart extra', 'line chart');
		const loose = rankCommandMatch(0.5, 'Live Line Chart', 'line chart');
		expect(exact).toBe(2);
		expect(prefix).toBe(1.25);
		expect(loose).toBe(0.5);
	});

	test('a row the fuzzy score drops stays dropped, and an empty search keeps the score', () => {
		expect(rankCommandMatch(0, 'Line chart', 'line')).toBe(0);
		expect(rankCommandMatch(0.3, 'Line chart', '  ')).toBe(0.3);
	});
});

describe('what the live region says', () => {
	const noun = { one: 'table', other: 'tables' };
	test.each([
		[0, 'No tables match.'],
		[1, '1 table available.'],
		[4, '4 tables available.'],
	])('%i rows', (count, words) => {
		expect(resultsSpoken(count, noun)).toBe(words);
	});
});
