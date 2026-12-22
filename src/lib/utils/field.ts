/**
 * What every field that is typed in shares (an input, a text area, a date range): a filled surface with an edge all
 * round at 3:1 against what it lies on (WCAG 2.2 § 1.4.11), since an empty one has nothing else to be found by, darker
 * under the pointer.
 */
export const fieldSurface =
	'bg-input border-field-line hover:border-muted-foreground rounded-md border transition-[border-color,box-shadow] duration-(--duration-fast)';

/** What opens a list (a select's or a combobox's trigger) is pressed, not typed in: a second button's tint, found by the
 *  value it shows and its chevron. Its edge is drawn for the focus, an open list and a refused value alone; one that
 *  cannot be opened is the quiet band of any disabled control. */
export const listSurface =
	'bg-control hover:bg-control-hover rounded-md border border-transparent transition-[background-color,border-color,box-shadow] duration-(--duration-fast) disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground aria-disabled:bg-muted aria-disabled:text-muted-foreground';

/** A field's heights are the buttons', so what stands on one line takes one size word: `xs` in a panel's toolbar or a
 *  table's head, `sm` in a popover or a side pane, the default on a page. */
export const fieldSize = {
	xs: 'h-6 rounded-sm px-2',
	sm: 'h-7 rounded-sm px-2',
	default: 'h-8 px-2.5',
} as const;
export type FieldSize = keyof typeof fieldSize;

/** With the focus the edge is a two-pixel line of the accent, or of the destructive colour where the value is refused. */
export const fieldFocus =
	'outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive';

/** A field that opens a list keeps the focus's edge while the list is open. */
export const fieldOpen =
	'data-[state=open]:border-primary data-[state=open]:ring-1 data-[state=open]:ring-primary';
