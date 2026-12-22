// Adapted from Baby UI's `toggle-group` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package): its segmented variant alone, re-skinned to this package's tokens.
import { tv, type VariantProps } from 'tailwind-variants';

// A quiet strip and one block of the accent's tint, with an edge of it, that slides to the chosen option: the look of the
// segment tabs, for a choice that shows no panel of its own.
export const toggleGroup = tv({
	slots: {
		root: 'bg-muted relative isolate inline-flex w-max shrink-0 items-stretch gap-0.5 rounded-md p-0.5',
		item: "text-muted-foreground hover:text-foreground focus-visible:ring-ring data-[state=on]:text-secondary-foreground relative z-1 inline-flex items-center justify-center gap-1.5 rounded-sm text-sm leading-none font-medium whitespace-nowrap transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
		indicator:
			'bg-secondary inset-ring-primary/75 inset-ring-1 pointer-events-none absolute top-0 left-0 block rounded-sm data-[ready=true]:transition-[translate,width] data-[ready=true]:duration-(--duration-slow) data-[ready=true]:ease-(--ease-drawer) motion-reduce:transition-none',
	},
	variants: {
		size: {
			sm: { root: 'h-7', item: 'px-2.5' },
			default: { root: 'h-8', item: 'px-3' },
		},
	},
	defaultVariants: { size: 'default' },
});

export type ToggleGroupSize = NonNullable<VariantProps<typeof toggleGroup>['size']>;
