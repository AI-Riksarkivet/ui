/** A trail split around its fold: `lead` and `tail` are drawn, `hidden` goes behind the ellipsis (empty when the
 *  whole trail fits). The current page is always the last of `tail`, so it is the one level a fold never takes. */
export type FoldedTrail<T> = { lead: T[]; hidden: T[]; tail: T[] };

/** Folds the middle of a trail so a deep one fits a narrow row: the first level and the last `maxVisible - 1` stay,
 *  the rest is handed back as `hidden`. `maxVisible` is at least 2 (the first level and the current page); a trail
 *  that fits comes back whole as `tail`. */
export function foldTrail<T>(trail: readonly T[], maxVisible: number): FoldedTrail<T> {
	const max = Math.max(2, Math.trunc(maxVisible));
	if (trail.length <= max) return { lead: [], hidden: [], tail: [...trail] };
	const keepTail = max - 1;
	return {
		lead: trail.slice(0, 1),
		hidden: trail.slice(1, trail.length - keepTail),
		tail: trail.slice(trail.length - keepTail),
	};
}
