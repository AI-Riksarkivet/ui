// Adapted from Baby UI's `combobox` (https://github.com/kanakkholwal/baby-ui, Apache-2.0; see THIRD_PARTY.md in this
// package): its slots, re-skinned to this package's tokens. The trigger is drawn as the select's; the sizes are this
// package's field heights rather than Baby UI's.
import { tv, type VariantProps } from 'tailwind-variants';
import { fieldFocus, fieldOpen, fieldSize, listSurface } from '../../utils/field.js';

export const combobox = tv({
	slots: {
		trigger: [
			listSurface,
			fieldFocus,
			fieldOpen,
			'text-foreground inline-flex w-full min-w-0 items-center justify-between text-left',
			'[&>span]:truncate [&_svg]:shrink-0',
		],
		chevron: 'text-muted-foreground',
		// As wide as its trigger, never narrower than a readable row.
		content: 'w-(--bits-popover-anchor-width) min-w-60 overflow-hidden p-0',
		list: '',
	},
	variants: {
		size: {
			xs: {
				trigger: [fieldSize.xs, 'gap-1 text-xs [&_svg]:size-3'],
				list: '[&_[data-slot=command-item]]:py-1 [&_[data-slot=command-item]]:text-xs',
			},
			sm: {
				trigger: [fieldSize.sm, 'gap-1.5 text-sm [&_svg]:size-3'],
				list: '[&_[data-slot=command-item]]:py-1 [&_[data-slot=command-item]]:text-xs',
			},
			default: {
				trigger: [fieldSize.default, 'gap-2 text-sm [&_svg]:size-3.5'],
				list: '',
			},
		},
	},
	defaultVariants: { size: 'default' },
});

export type ComboboxSize = NonNullable<VariantProps<typeof combobox>['size']>;
