// What the combobox's parts share: whether it is open, and the id of the command its popup holds, which the trigger
// names in `aria-controls` while open (an expanded combobox says what it controls, WAI-ARIA 1.2). The popover's own
// content element is not named: Bits UI 2.18.1 renders it with no id, measured 2026-12-13.
import { createContext } from 'svelte';

export type ComboboxContext = {
	readonly open: boolean;
	readonly contentId: string;
};

export const [getCombobox, setCombobox] = createContext<ComboboxContext>();
