// Adapted from Baby UI's `combobox` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package): its slots, re-skinned to this package's tokens. The trigger is a field like the select's (a filled
// surface whose bottom edge is the 3:1 control line, the accent's line when it has focus or is open); the sizes are
// this package's two control heights rather than Baby UI's four.
import { tv, type VariantProps } from 'tailwind-variants';

export const combobox = tv({
	slots: {
		trigger: [
			'bg-input border-field-line text-foreground inline-flex w-full min-w-0 items-center justify-between rounded-none border-0 border-b text-left',
			'hover:bg-accent/60 transition-[background-color,border-color,box-shadow] duration-(--duration-fast) motion-reduce:transition-none',
			'focus-visible:border-primary focus-visible:shadow-[inset_0_-1px_0_0_var(--primary)] focus-visible:outline-none',
			'data-[state=open]:border-primary data-[state=open]:shadow-[inset_0_-1px_0_0_var(--primary)]',
			'disabled:bg-muted disabled:text-muted-foreground disabled:pointer-events-none',
			'[&>span]:truncate [&_svg]:shrink-0',
		],
		chevron: 'text-muted-foreground',
		// As wide as its trigger, never narrower than a readable row.
		content: 'w-(--bits-popover-anchor-width) min-w-60 overflow-hidden p-0',
		list: '',
	},
	variants: {
		size: {
			sm: {
				trigger: 'h-7 gap-1.5 px-2 text-xs [&_svg]:size-3',
				list: '[&_[data-slot=command-item]]:py-1 [&_[data-slot=command-item]]:text-xs',
			},
			default: {
				trigger: 'h-8 gap-2 px-2.5 text-sm [&_svg]:size-3.5',
				list: '',
			},
		},
	},
	defaultVariants: { size: 'default' },
});

export type ComboboxSize = NonNullable<VariantProps<typeof combobox>['size']>;
