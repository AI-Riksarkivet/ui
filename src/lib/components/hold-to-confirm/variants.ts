// Adapted from Baby UI's `hold-to-confirm` (Apache-2.0; see THIRD_PARTY.md in this package), re-skinned to the tokens:
// its corners and its label a button's, the fill the destructive colour.
import { tv, type VariantProps } from 'tailwind-variants';

// The fill is a second, inverted copy of the face revealed by clip-path, so the text flips colour exactly at the
// fill's edge.
export const holdToConfirm = tv({
	slots: {
		root: 'group/hold focus-visible:ring-ring focus-visible:ring-offset-background relative inline-flex touch-manipulation items-center justify-center rounded-md border text-sm leading-none font-medium transition-[background-color,border-color,opacity,scale] duration-(--duration-fast) ease-(--ease-ui-out) outline-none select-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:border-border-strong disabled:bg-muted disabled:text-muted-foreground aria-disabled:cursor-default data-holding:scale-[0.98] motion-reduce:transition-none',
		fill: 'pointer-events-none absolute -inset-px flex items-center justify-center rounded-[inherit]',
		face: 'inline-flex items-center gap-2 whitespace-nowrap',
		icon: 'grid size-[1.125em] flex-none place-items-center [&_svg]:size-[1.125em]',
		// pathLength=1 lets one dash draw the tick from its short stroke once the hold completes.
		check:
			'transition-[stroke-dashoffset] delay-75 duration-300 ease-(--ease-ui-out) [stroke-dasharray:1] [stroke-dashoffset:1] group-data-[state=done]/hold:[stroke-dashoffset:0] motion-reduce:transition-none',
	},
	variants: {
		variant: {
			default: {
				root: 'bg-control text-foreground hover:bg-control-hover data-[state=armed]:border-muted-foreground border-transparent',
				fill: 'bg-primary text-primary-foreground',
			},
			destructive: {
				// At rest a destructive button's own tint; armed, its edge drawn in the destructive colour, which is 3:1 or better
				// as a mark in every theme (WCAG 1.4.11).
				root: 'bg-destructive/12 text-destructive-ink hover:bg-destructive/16 data-[state=armed]:border-destructive border-transparent',
				fill: 'bg-destructive text-destructive-foreground',
			},
		},
		size: {
			xs: { root: 'h-6 rounded-sm px-2 text-xs' },
			sm: { root: 'h-7 rounded-sm px-2.5' },
			default: { root: 'h-8 px-3' },
		},
	},
	defaultVariants: { variant: 'default', size: 'default' },
});

export type HoldToConfirmVariant = NonNullable<VariantProps<typeof holdToConfirm>['variant']>;
export type HoldToConfirmSize = NonNullable<VariantProps<typeof holdToConfirm>['size']>;
