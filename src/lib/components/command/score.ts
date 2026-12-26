// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package), unchanged in behaviour.

/** Lifts exact and prefix matches of an item's value above looser fuzzy matches.
 *  Without it, "line chart" ranks "Live Line Chart" first. */
export function rankCommandMatch(base: number, value: string, search: string): number {
	if (base <= 0) return 0;
	const query = search.trim().toLowerCase();
	if (!query) return base;
	const name = value.trim().toLowerCase();
	if (name === query) return 2;
	if (name.startsWith(query)) return 1 + base / 2;
	return base;
}

/** What stands where no row does, and is said there, unless the caller has words of its own (`Command.Empty`). */
export function nothingMatches(noun: { one: string; other: string }, search: string): string {
	const term = search.trim();
	return term === '' ? `No ${noun.other}.` : `No ${noun.one} matches “${term}”.`;
}

/** What the live region says of the rows there are, once they settle. */
export function resultsSpoken(count: number, noun: { one: string; other: string }): string {
	return `${count} ${count === 1 ? noun.one : noun.other} available.`;
}
