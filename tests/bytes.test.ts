import { describe, expect, test } from 'vitest';
import { formatBytes } from '../src/lib/utils/bytes.js';

describe('a byte count', () => {
	test('prints the binary unit it divided by', () => {
		expect(formatBytes(0)).toBe('0 B');
		expect(formatBytes(1023)).toBe('1023 B');
		expect(formatBytes(1024)).toBe('1 KiB');
		expect(formatBytes(1536)).toBe('1.5 KiB');
		expect(formatBytes(5 * 1024 ** 3)).toBe('5 GiB');
		expect(formatBytes(10n * 1024n ** 2n)).toBe('10 MiB');
		expect(formatBytes(1234567, 2)).toBe('1.18 MiB');
	});

	test('anything not a count of bytes is a dash', () => {
		for (const bad of [null, undefined, -1, Number.NaN, Number.POSITIVE_INFINITY])
			expect(formatBytes(bad)).toBe('—');
	});
});
