import { describe, expect, test } from 'vitest';
import { parted } from '../src/lib/components/middle-truncation/parted.js';

describe('a name cut in its middle keeps', () => {
	test.each([
		['the year that ends it', 'Landskapshandlingar 1663', ['Landskapshandlingar', ' 1663']],
		[
			'as many whole words as fit its end',
			'Karta af Hamnen och Farleden 1705 · page 2',
			['Karta af Hamnen och Farleden 1705', ' · page 2'],
		],
		['the end of one long word, as of an id', 'fe00cd746463ad2c', ['fe00cd7464', '63ad2c']],
		[
			'the end of a last word that is long',
			'crew 0042-harbour-register',
			['crew 0042-harbour-re', 'gister'],
		],
		['a whole date', 'Harbour log 2026-12-01', ['Harbour log ', '2026-12-01']],
		['all of a short one', 'Harbour', ['', 'Harbour']],
	])('%s', (_, text, parts) => {
		expect(parted(text)).toEqual(parts);
		expect(parted(text).join('')).toBe(text);
	});
});
