// Adapted from Baby UI's `command` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package): the slots of its `default` variant, re-skinned to this package's tokens. The `framed`, `launcher` and
// `spotlight` variants, the sliding marker, the filter tray and the key-hint footer are not taken.
import { tv } from 'tailwind-variants';

export const commandFrame = tv({
	slots: {
		body: 'text-popover-foreground relative flex min-h-0 flex-col overflow-hidden bg-transparent',
		inputWrap: 'border-field-line bg-input flex h-9 shrink-0 items-center gap-2 border-b px-2.5',
		inputIcon: 'text-muted-foreground size-4 shrink-0',
		input:
			'placeholder:text-muted-foreground h-9 w-full min-w-0 bg-transparent text-sm outline-none disabled:cursor-not-allowed disabled:opacity-50',
		kbd: 'bg-muted text-muted-foreground inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-none px-1.5 font-sans text-xs',
		// The primitive measures its rows into a height variable, so filtering eases instead of snapping; the list's own
		// padding is on top of it, or the last row is cut by as much.
		list: 'relative h-[calc(var(--bits-command-list-height)+0.5rem)] max-h-72 min-h-0 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain p-1 transition-[height] duration-(--duration-base) ease-(--ease-ui-out) motion-reduce:transition-none',
		groupHeading: 'text-muted-foreground px-2 py-1.5 text-[0.6875rem] tracking-[0.07em] uppercase',
		groupItems: '',
		item: [
			'relative flex w-full cursor-default items-center gap-2 rounded-none px-2 py-1.5 text-left text-sm outline-none select-none',
			'[&_svg]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
			'data-[selected]:bg-accent data-[selected]:text-foreground data-[selected]:[&_svg]:text-foreground',
			'data-[disabled]:text-muted-foreground data-[disabled]:pointer-events-none',
		],
		empty: 'text-muted-foreground py-6 text-center text-sm',
		loading: 'text-muted-foreground py-6 text-center text-sm',
		shortcut: 'text-muted-foreground ml-auto shrink-0 text-xs tracking-widest',
		separator: 'bg-border -mx-1 my-1 h-px border-0',
		dialog:
			'max-h-[min(30rem,70dvh)] w-[min(36rem,calc(100vw-2rem))] max-w-none gap-0 p-0 top-[14dvh] translate-y-0 overflow-hidden',
	},
});
