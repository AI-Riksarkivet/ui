// Adapted from Baby UI's `toggle-group` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package): its segmented variant alone, re-skinned to this package's tokens.
import { tv, type VariantProps } from 'tailwind-variants';

// A recessed strip and one raised block that slides to the chosen option: the look of the segment tabs, for a choice
// that shows no panel of its own.
export const toggleGroup = tv({
	slots: {
		root: 'bg-muted relative isolate inline-flex w-max shrink-0 items-stretch gap-0.5 rounded-none p-0.5',
		item: "text-muted-foreground hover:text-foreground focus-visible:ring-ring data-[state=on]:text-foreground relative z-1 inline-flex items-center justify-center gap-1.5 rounded-none text-sm leading-none whitespace-nowrap transition-colors duration-(--duration-fast) outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
		indicator:
			'bg-card pointer-events-none absolute top-0 left-0 block shadow-[inset_0_-2px_0_0_var(--primary)] data-[ready=true]:transition-[translate,width] data-[ready=true]:duration-(--duration-slow) data-[ready=true]:ease-(--ease-drawer) motion-reduce:transition-none',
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
