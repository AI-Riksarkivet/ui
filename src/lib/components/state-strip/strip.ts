import type { StatusMarkTone } from '../status-mark/index.js';

/** One state the strip counts: its value (what a filter holds), its label and how many are in it. `tone` is the status
 *  the rows beside the strip mark the state with, which the compact strip then wears too in place of its ramp block. */
export type StateStripItem = {
	value: string;
	label: string;
	count: number;
	tone?: StatusMarkTone;
};

/** The ramp step (1 to 5, `--block-1` to `--block-5`) the item at `index` of `total` is drawn in: spread from the
 *  lightest step to the darkest so neighbours differ however many states there are; a lone state is the accent
 *  itself (step 4). Past five states, neighbours may share a step. */
export function rampStep(index: number, total: number): 1 | 2 | 3 | 4 | 5 {
	if (total <= 1) return 4;
	const step = 1 + Math.round((Math.min(Math.max(index, 0), total - 1) * 4) / (total - 1));
	return step as 1 | 2 | 3 | 4 | 5;
}

/** The pressed values after `value` is pressed: added or taken out, in the strip's own order; with `multiple` off, it
 *  replaces whatever was pressed, and pressing it again presses nothing. */
export function toggle(
	pressed: readonly string[],
	value: string,
	order: readonly string[],
	multiple: boolean,
): string[] {
	const on = pressed.includes(value);
	if (!multiple) return on ? [] : [value];
	const next = on ? pressed.filter((v) => v !== value) : [...pressed, value];
	return order.filter((v) => next.includes(v));
}

/** Each item's share of the total, for the proportional bar; all zero when nothing is counted. */
export function shares(items: readonly StateStripItem[]): number[] {
	const counts = items.map((i) => (Number.isFinite(i.count) && i.count > 0 ? i.count : 0));
	const total = counts.reduce((a, b) => a + b, 0);
	return counts.map((c) => (total === 0 ? 0 : c / total));
}
