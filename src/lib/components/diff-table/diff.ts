/** How a row changed between the two sides. */
export type DiffRowChange = 'added' | 'removed' | 'changed';

/** One changed row: a field, what kind of thing it is, and what it is (or, for a change, what it was and is). */
export type DiffRow = {
	key: string;
	label: string;
	/** A kind or a group, shown as a badge (a column's type family, a setting's section). */
	category?: string;
	/** The value on the side it stands on: the new one for `added` and `changed`, the old one for `removed`. */
	detail: string;
	/** For `changed`, the value it had. */
	before?: string;
	change: DiffRowChange;
	/** Starting state of a selectable row when the table owns the map; included unless it says otherwise. */
	included?: boolean;
};

export const DIFF_SIGN: Record<DiffRowChange, string> = { removed: '−', added: '+', changed: '~' };

export const isDiffRowIncluded = (
	row: DiffRow,
	map: Record<string, boolean> | undefined,
): boolean => map?.[row.key] ?? row.included ?? true;

export const seedDiffIncluded = (rows: readonly DiffRow[]): Record<string, boolean> =>
	Object.fromEntries(rows.map((row) => [row.key, row.included ?? true]));

/** The included rows, counted by kind. A table that is not selectable includes every row. */
export function diffSummary(
	rows: readonly DiffRow[],
	map: Record<string, boolean> | undefined,
): { keys: string[]; additions: number; removals: number; changes: number; total: number } {
	const kept = rows.filter((row) => isDiffRowIncluded(row, map));
	const count = (change: DiffRowChange) => kept.filter((row) => row.change === change).length;
	return {
		keys: kept.map((row) => row.key),
		additions: count('added'),
		removals: count('removed'),
		changes: count('changed'),
		total: kept.length,
	};
}

export const diffPlural = (count: number, word: string): string =>
	`${count} ${word}${count === 1 ? '' : 's'}`;
