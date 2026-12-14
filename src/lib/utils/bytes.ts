/**
 * A byte count for people: binary steps (1 KiB is 1024 bytes) under their binary names, so the unit printed is the
 * unit divided by. `Intl.NumberFormat`'s `unit` style knows only the decimal units (`kilobyte`), hence this helper.
 */
const UNITS = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'] as const;

/** `formatBytes(1536)` is `1.5 KiB`; whole bytes stay whole; anything not a finite count of bytes is `—`. */
export function formatBytes(bytes: number | bigint | null | undefined, fractionDigits = 1): string {
	if (bytes === null || bytes === undefined) return '—';
	const n = typeof bytes === 'bigint' ? Number(bytes) : bytes;
	if (!Number.isFinite(n) || n < 0) return '—';
	let value = n;
	let unit = 0;
	while (value >= 1024 && unit < UNITS.length - 1) {
		value /= 1024;
		unit += 1;
	}
	if (unit === 0) return `${Math.round(value)} B`;
	return `${value.toFixed(fractionDigits).replace(/\.0+$/, '')} ${UNITS[unit]}`;
}
