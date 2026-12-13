/**
 * How a list row says it is selected, by where it sits (WAI-ARIA 1.2):
 * - `option`: the row is an option of a `listbox` the caller renders (`aria-multiselectable` on it for one of many),
 *   and its selection is `aria-selected`, true or false on every option;
 * - `current`: a plain list where one row is the one shown (the item a detail pane opens), `aria-current` on it alone;
 * - `pressed`: a plain list where several rows may be chosen at once, each a toggle, `aria-pressed` true or false.
 */
export type ListRowSelection = 'option' | 'current' | 'pressed';

type SelectionAttributes = {
	role?: 'option';
	'aria-selected'?: boolean;
	'aria-current'?: 'true';
	'aria-pressed'?: boolean;
};

/** The ARIA attributes a row's button carries for its selection. */
export function selectionAttributes(
	selection: ListRowSelection,
	selected: boolean,
): SelectionAttributes {
	switch (selection) {
		case 'option':
			return { role: 'option', 'aria-selected': selected };
		case 'current':
			return selected ? { 'aria-current': 'true' } : {};
		case 'pressed':
			return { 'aria-pressed': selected };
		default:
			throw new TypeError(`selection must be option, current or pressed: ${String(selection)}`);
	}
}
