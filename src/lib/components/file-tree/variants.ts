// Adapted from Baby UI's `file-tree` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package): its slots and sizes, re-skinned to this package's tokens (square rows, the selected row the accent's row
// surface with the accent's inset edge, as a sidebar row marks the page it is on) and motion tokens.
import { tv, type VariantProps } from 'tailwind-variants';

export const fileTree = tv({
	slots: {
		root: 'font-mono select-none',
		row: [
			'flex min-w-0 cursor-pointer items-center rounded-none outline-none no-underline',
			'transition-colors duration-(--duration-fast) motion-reduce:transition-none',
			'hover:bg-accent hover:text-foreground focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-inset',
		],
		chevron:
			'shrink-0 transition-transform duration-(--duration-base) ease-(--ease-ui-out) motion-reduce:transition-none',
		spacer: 'shrink-0',
		icon: 'flex shrink-0 items-center [&_svg]:size-full',
		name: 'truncate',
		group:
			'grid grid-rows-[0fr] transition-[grid-template-rows] duration-(--duration-base) ease-(--ease-ui-out) data-[open]:grid-rows-[1fr] motion-reduce:transition-none',
		groupInner: 'min-h-0 overflow-hidden',
		note: 'text-muted-foreground truncate font-sans',
	},
	variants: {
		size: {
			sm: {
				root: 'text-xs',
				row: 'gap-1 py-0.5 pr-1.5',
				chevron: 'size-3',
				spacer: 'size-3',
				icon: 'size-3',
				note: 'py-0.5 pr-1.5 text-xs',
			},
			default: {
				root: 'text-sm',
				row: 'gap-1.5 py-1 pr-2',
				chevron: 'size-3.5',
				spacer: 'size-3.5',
				icon: 'size-3.5',
				note: 'py-1 pr-2 text-xs',
			},
		},
		selected: {
			true: { row: 'bg-accent text-foreground shadow-[inset_2px_0_0_0_var(--primary)]' },
			false: { row: 'text-muted-foreground' },
		},
		guide: {
			true: { row: 'border-border border-l', note: 'border-border border-l' },
			false: {},
		},
	},
	defaultVariants: { size: 'default', selected: false, guide: false },
});

export type FileTreeSize = NonNullable<VariantProps<typeof fileTree>['size']>;

/** Left inset of a root-level row, in px; nested rows add `indent` per level on top. */
export const ROW_INSET: Record<FileTreeSize, number> = { sm: 6, default: 8 };
